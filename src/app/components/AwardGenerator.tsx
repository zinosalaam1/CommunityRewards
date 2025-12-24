import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Gamepad, Flame, Download, Plus, X, Eye } from 'lucide-react';
import html2canvas from 'html2canvas';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { CertificatePreview } from './CertificatePreview';

interface WinnerData {
  id: string;
  name: string;
  phone: string;
  awardType: string;
}

const awardTypes = [
  {
    id: 'most-active',
    title: 'Most Active Member',
    emoji: '🏅',
    icon: Medal,
    gradient: '#facc15, #eab308, #f97316',
    color: '#FFD700',
  },
  {
    id: 'best-gamer',
    title: 'Best Gamer',
    emoji: '🎮',
    icon: Gamepad,
    gradient: '#22d3ee, #3b82f6, #4f46e5',
    color: '#00D9FF',
  },
  {
    id: 'vibes-manager',
    title: 'Vibes Manager',
    emoji: '😎',
    icon: Trophy,
    gradient: '#f472b6, #a855f7, #9333ea',
    color: '#FF69B4',
  },
  {
    id: 'community-mvp',
    title: 'Community MVP',
    emoji: '🔥',
    icon: Flame,
    gradient: '#fb923c, #ef4444, #dc2626',
    color: '#FF4500',
  },
];

export function AwardGenerator() {
  const [winners, setWinners] = useState<WinnerData[]>([]);
  const [currentWinner, setCurrentWinner] = useState({
    name: '',
    phone: '',
    awardType: '',
  });
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);
  const [previewWinner, setPreviewWinner] = useState<WinnerData | null>(null);
  const certificateRef = useRef<HTMLDivElement>(null);

  const addWinner = () => {
    if (currentWinner.name && currentWinner.phone && currentWinner.awardType) {
      setWinners([
        ...winners,
        {
          id: Date.now().toString(),
          ...currentWinner,
        },
      ]);
      setCurrentWinner({ name: '', phone: '', awardType: '' });
    }
  };

  const removeWinner = (id: string) => {
    setWinners(winners.filter((w) => w.id !== id));
    if (previewWinner?.id === id) {
      setPreviewWinner(null);
    }
  };

  const downloadCertificate = async (winner: WinnerData) => {
    setGeneratingFor(winner.id);

    // Wait for the component to render
    await new Promise((resolve) => setTimeout(resolve, 100));

    if (certificateRef.current) {
      try {
        const canvas = await html2canvas(certificateRef.current, {
          backgroundColor: '#000000',
          scale: 2,
          logging: false,
          useCORS: true,
        });

        const link = document.createElement('a');
        link.download = `${winner.name.replace(/\s+/g, '_')}_${
          awardTypes.find((a) => a.id === winner.awardType)?.title.replace(/\s+/g, '_')
        }.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (error) {
        console.error('Error generating certificate:', error);
        alert('Error generating certificate. Please try again.');
      }
    }

    setGeneratingFor(null);
  };

  const getAwardInfo = (awardTypeId: string) => {
    return awardTypes.find((a) => a.id === awardTypeId);
  };

  const getCertificateData = (winner: WinnerData) => {
    const award = getAwardInfo(winner.awardType);
    if (!award) return null;

    return {
      name: winner.name,
      phone: winner.phone,
      emoji: award.emoji,
      gradient: award.gradient,
      color: award.color,
      title: award.title,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl mb-4 text-white flex items-center justify-center gap-3">
            <Trophy className="w-12 h-12 text-yellow-400" />
            Tour Arcade Awards Generator
          </h1>
          <p className="text-xl text-gray-300">
            Create personalized award graphics for your winners!
          </p>
        </motion.div>

        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20"
        >
          <h2 className="text-2xl mb-6 text-white">Add Winner</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label htmlFor="name" className="text-white mb-2">
                Winner Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., Sarah Chen"
                value={currentWinner.name}
                onChange={(e) =>
                  setCurrentWinner({ ...currentWinner, name: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="text-white mb-2">
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="e.g., +1 234-567-8900"
                value={currentWinner.phone}
                onChange={(e) =>
                  setCurrentWinner({ ...currentWinner, phone: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div>
              <Label htmlFor="award" className="text-white mb-2">
                Award Type
              </Label>
              <Select
                value={currentWinner.awardType}
                onValueChange={(value) =>
                  setCurrentWinner({ ...currentWinner, awardType: value })
                }
              >
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select award" />
                </SelectTrigger>
                <SelectContent>
                  {awardTypes.map((award) => (
                    <SelectItem key={award.id} value={award.id}>
                      {award.emoji} {award.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            onClick={addWinner}
            disabled={!currentWinner.name || !currentWinner.phone || !currentWinner.awardType}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Winner
          </Button>
        </motion.div>

        {/* Winners List */}
        {winners.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8"
          >
            <h2 className="text-2xl mb-6 text-white">Winners List</h2>
            <div className="space-y-4">
              {winners.map((winner) => {
                const award = getAwardInfo(winner.awardType);
                if (!award) return null;

                return (
                  <motion.div
                    key={winner.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/5 rounded-lg p-4 flex items-center justify-between border border-white/10"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-3xl">{award.emoji}</div>
                      <div>
                        <p className="text-white">{winner.name}</p>
                        <p className="text-sm text-gray-400">{winner.phone}</p>
                        <p className="text-sm text-gray-300">{award.title}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setPreviewWinner(winner)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button
                        onClick={() => downloadCertificate(winner)}
                        className="bg-green-600 hover:bg-green-700"
                        disabled={generatingFor === winner.id}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {generatingFor === winner.id ? 'Generating...' : 'Download'}
                      </Button>
                      <Button
                        onClick={() => removeWinner(winner.id)}
                        variant="destructive"
                        size="icon"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Preview Modal */}
        {previewWinner && getCertificateData(previewWinner) && (
          <CertificatePreview
            data={getCertificateData(previewWinner)!}
            onClose={() => setPreviewWinner(null)}
          />
        )}

        {/* Hidden Certificate for Download */}
        {generatingFor && (() => {
          const winner = winners.find((w) => w.id === generatingFor);
          const certData = winner ? getCertificateData(winner) : null;
          
          return certData ? (
            <CertificatePreview
              data={certData}
              onClose={() => {}}
              forDownload={true}
              certificateRef={certificateRef}
            />
          ) : null;
        })()}
      </div>
    </div>
  );
}
