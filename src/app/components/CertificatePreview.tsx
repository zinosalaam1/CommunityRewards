import { X } from 'lucide-react';
import { Button } from './ui/button';

interface CertificateData {
  name: string;
  phone: string;
  emoji: string;
  gradient: string;
  color: string;
  title: string;
}

interface CertificatePreviewProps {
  data: CertificateData;
  onClose: () => void;
  forDownload?: boolean;
  certificateRef?: React.RefObject<HTMLDivElement>;
}

export function CertificatePreview({ data, onClose, forDownload = false, certificateRef }: CertificatePreviewProps) {
  const scale = forDownload ? 1 : 0.4;
  
  return (
    <>
      {!forDownload && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-auto"
          onClick={onClose}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <Button
              onClick={onClose}
              variant="destructive"
              size="icon"
              className="absolute -top-4 -right-4 z-10 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>
            <div style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>
              <Certificate data={data} />
            </div>
          </div>
        </div>
      )}
      
      {forDownload && certificateRef && (
        <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
          <div ref={certificateRef}>
            <Certificate data={data} />
          </div>
        </div>
      )}
    </>
  );
}

function Certificate({ data }: { data: CertificateData }) {
  return (
    <div
      style={{
        width: '1080px',
        height: '1080px',
        background: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 50%, #1e1b4b 100%)',
        padding: '60px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background Pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          backgroundImage:
            'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.2) 0%, transparent 50%)',
        }}
      />

      {/* Border */}
      <div
        style={{
          position: 'absolute',
          inset: '40px',
          border: '3px solid rgba(255,255,255,0.3)',
          borderRadius: '20px',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: '40px',
        }}
      >
        {/* Logo/Icon */}
        <div
          style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${data.gradient})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          <span style={{ fontSize: '80px' }}>{data.emoji}</span>
        </div>

        {/* Certificate Title */}
        <div>
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '4px',
            }}
          >
            Certificate of Excellence
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '40px',
            }}
          >
            This is to certify that
          </p>
        </div>

        {/* Winner Name */}
        <div
          style={{
            padding: '30px 60px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '15px',
            border: '2px solid rgba(255,255,255,0.2)',
          }}
        >
          <h2
            style={{
              fontSize: '56px',
              fontWeight: 'bold',
              color: data.color,
              marginBottom: '10px',
            }}
          >
            {data.name}
          </h2>
          <p
            style={{
              fontSize: '20px',
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            {data.phone}
          </p>
        </div>

        {/* Award Type */}
        <div>
          <p
            style={{
              fontSize: '28px',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '15px',
            }}
          >
            has been awarded
          </p>
          <h3
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: data.color,
            }}
          >
            {data.title}
          </h3>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: '40px',
          }}
        >
          <p
            style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '10px',
            }}
          >
            🎉 TOUR ARCADE 🎉
          </p>
          <p
            style={{
              fontSize: '18px',
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            Community Awards • December 24, 2025
          </p>
        </div>
      </div>
    </div>
  );
}
