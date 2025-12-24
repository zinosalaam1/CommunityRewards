import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Gamepad, Heart, Flame, Medal, Star, Sparkles } from 'lucide-react';

interface Award {
  id: number;
  title: string;
  emoji: string;
  icon: React.ElementType;
  winner: string;
  description: string;
  color: string;
  gradient: string;
}

const awards: Award[] = [
  {
    id: 1,
    title: 'Most Active Member',
    emoji: '🏅',
    icon: Medal,
    winner: 'Sarah Chen',
    description: 'Always online, always helping, always amazing!',
    color: '#FFD700',
    gradient: 'from-yellow-400 to-yellow-600',
  },
  {
    id: 2,
    title: 'Best Gamer',
    emoji: '🎮',
    icon: Gamepad,
    winner: 'Alex Rivera',
    description: 'Undefeated champion across all tournaments!',
    color: '#00D9FF',
    gradient: 'from-cyan-400 to-blue-600',
  },
  {
    id: 3,
    title: 'Vibes Manager',
    emoji: '😎',
    icon: Heart,
    winner: 'Jordan Kim',
    description: 'Keeping the energy positive and the community thriving!',
    color: '#FF69B4',
    gradient: 'from-pink-400 to-purple-600',
  },
  {
    id: 4,
    title: 'Community MVP',
    emoji: '🔥',
    icon: Flame,
    winner: 'Taylor Morgan',
    description: 'The heart and soul of Tour Arcade!',
    color: '#FF4500',
    gradient: 'from-orange-400 to-red-600',
  },
];

export function CommunityAwards() {
  const [selectedAward, setSelectedAward] = useState<number | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleCardClick = (id: number) => {
    setSelectedAward(selectedAward === id ? null : id);
    setConfettiTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Trophy className="w-12 h-12 text-yellow-400" />
          <h1 className="text-6xl text-white">Community Awards</h1>
          <Trophy className="w-12 h-12 text-yellow-400" />
        </div>
        <p className="text-xl text-gray-300">
          Because Tour Arcade is nothing without its people ❤️
        </p>
      </motion.div>

      {/* Awards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {awards.map((award, index) => {
          const Icon = award.icon;
          const isSelected = selectedAward === award.id;

          return (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => handleCardClick(award.id)}
              className="cursor-pointer"
            >
              <div
                className={`relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-white shadow-2xl shadow-white/50'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                {/* Animated Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${award.gradient} opacity-20 rounded-2xl`}
                  animate={{
                    opacity: isSelected ? 0.4 : 0.2,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Floating Sparkles */}
                {isSelected && (
                  <>
                    <motion.div
                      key={`sparkle1-${confettiTrigger}`}
                      initial={{ opacity: 0, y: 0, x: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: -100,
                        x: -50,
                        scale: [0, 1, 0],
                      }}
                      transition={{ duration: 1.5 }}
                      className="absolute top-1/2 left-1/2"
                    >
                      <Sparkles className="w-6 h-6 text-yellow-300" />
                    </motion.div>
                    <motion.div
                      key={`sparkle2-${confettiTrigger}`}
                      initial={{ opacity: 0, y: 0, x: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: -100,
                        x: 50,
                        scale: [0, 1, 0],
                      }}
                      transition={{ duration: 1.5, delay: 0.2 }}
                      className="absolute top-1/2 left-1/2"
                    >
                      <Star className="w-6 h-6 text-pink-300" />
                    </motion.div>
                    <motion.div
                      key={`sparkle3-${confettiTrigger}`}
                      initial={{ opacity: 0, y: 0, x: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: -120,
                        x: 0,
                        scale: [0, 1.2, 0],
                      }}
                      transition={{ duration: 1.5, delay: 0.1 }}
                      className="absolute top-1/2 left-1/2"
                    >
                      <Sparkles className="w-8 h-8 text-blue-300" />
                    </motion.div>
                  </>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon and Emoji */}
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      animate={{
                        rotate: isSelected ? 360 : 0,
                        scale: isSelected ? 1.2 : 1,
                      }}
                      transition={{ duration: 0.5 }}
                      className="bg-white/20 p-3 rounded-full"
                    >
                      <Icon
                        className="w-8 h-8"
                        style={{ color: award.color }}
                      />
                    </motion.div>
                    <motion.span
                      animate={{
                        rotate: isSelected ? [0, -10, 10, -10, 0] : 0,
                      }}
                      transition={{ duration: 0.5 }}
                      className="text-4xl"
                    >
                      {award.emoji}
                    </motion.span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl mb-2 text-white">
                    {award.title}
                  </h3>

                  {/* Winner */}
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isSelected ? 1.05 : 1,
                    }}
                    className="bg-white/10 rounded-lg p-3 mb-3"
                  >
                    <p className="text-sm text-gray-300 mb-1">Winner</p>
                    <p
                      className="text-xl"
                      style={{ color: award.color }}
                    >
                      {award.winner}
                    </p>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    initial={false}
                    animate={{
                      opacity: isSelected ? 1 : 0.7,
                    }}
                    className="text-sm text-gray-300"
                  >
                    {award.description}
                  </motion.p>

                  {/* Pulsing Indicator */}
                  {isSelected && (
                    <motion.div
                      className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-2"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                      }}
                    >
                      <Star className="w-4 h-4 text-yellow-900 fill-yellow-900" />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="text-center mt-16"
      >
        <p className="text-xl text-gray-400">
          🎉 Congratulations to all our amazing winners! 🎉
        </p>
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-sm text-gray-500 mt-2"
        >
          Click on any award to celebrate! ✨
        </motion.p>
      </motion.div>
    </div>
  );
}
