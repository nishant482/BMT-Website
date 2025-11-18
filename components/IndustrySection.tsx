import React from 'react';

// Type definitions
interface SectionData {
  title: string;
  points: string[];
  image: string;
  power: string;
}

interface FeatureItemProps {
  children: React.ReactNode;
  index: number;
}

interface PowerBadgeProps {
  power: string;
}

interface ImageCardProps {
  image: string;
  power: string;
}

// Feature Item Component
const FeatureItem: React.FC<FeatureItemProps> = ({ children, index }) => {
  return (
    <li 
      className="feature-item"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="feature-icon">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path 
            d="M8 0L10.472 5.528L16 8L10.472 10.472L8 16L5.528 10.472L0 8L5.528 5.528L8 0Z" 
            fill="currentColor"
          />
        </svg>
      </div>
      <span className="feature-text">{children}</span>
    </li>
  );
};

// Power Badge Component
const PowerBadge: React.FC<PowerBadgeProps> = ({ power }) => {
  return (
    <div className="power-badge">
      <div className="power-badge-inner">
        <span className="power-text">{power}</span>
        <div className="power-pulse"></div>
      </div>
    </div>
  );
};

// Image Card Component
const ImageCard: React.FC<ImageCardProps> = ({ image, power }) => {
  return (
    <div className="image-card">
      <div className="image-container">
        <img 
          src={image} 
          alt="Industry Representative" 
          className="main-image"
        />
        <div className="image-overlay"></div>
        <div className="gradient-border"></div>
      </div>
      <PowerBadge power={power} />
      
      {/* Decorative elements */}
      <div className="floating-element element-1"></div>
      <div className="floating-element element-2"></div>
      <div className="floating-element element-3"></div>
    </div>
  );
};

// Main Component
const IndustrySection: React.FC = () => {
  const sectionData: SectionData = {
    title: 'Best Electronics Industries in India',
    points: [
      'Complete In-House manufacturing like R&D, Injection Moulding, SMT, Assembly lines, Testing Equipment, Ageing, Packaging etc',
      'Our Vendor Lead time is 15-18 days depending upon the models.',
      'Complete range from 10W to 65W under one roof',
      'Clear the audit of SeDex, Amazon, flipkart, Havells and implement 7 gate process to manufacture to raise the Quality of products.'
    ],
    image: 'WhatsApp Image 2025-08-24 at 10.33.55 AM (1).jpeg',
    power: ''
  };

  return (
    <div className="industry-section">
      {/* Background decorations */}
      <div className="bg-decoration decoration-1"></div>
      <div className="bg-decoration decoration-2"></div>
      <div className="bg-decoration decoration-3"></div>
      
      <div className="section-container">
        {/* Content Area */}
        <div className="content-area">
          <div className="content-header">
            <div className="badge">
              <span>WHY CHOOSE US</span>
              <div className="badge-glow"></div>
            </div>
            <h1 className="main-title">
              {sectionData.title}
              <div className="title-underline"></div>
            </h1>
          </div>
          
          <ul className="features-list">
            {sectionData.points.map((point, index) => (
              <FeatureItem key={index} index={index}>
                {point}
              </FeatureItem>
            ))}
          </ul>
        </div>

        {/* Image Area */}
<div className="image-area" style={{ height: 600 }}>
  <ImageCard image={sectionData.image} power={sectionData.power} />
</div>





      </div>

      <style jsx>{`
        .industry-section {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .bg-decoration {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          pointer-events: none;
        }

        .decoration-1 {
          width: 300px;
          height: 300px;
          top: -100px;
          right: -100px;
          animation: float 20s ease-in-out infinite;
        }

        .decoration-2 {
          width: 200px;
          height: 200px;
          bottom: -50px;
          left: -50px;
          animation: float 15s ease-in-out infinite reverse;
        }

        .decoration-3 {
          width: 150px;
          height: 150px;
          top: 50%;
          left: 10%;
          animation: float 25s ease-in-out infinite;
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 0.6fr;
          gap: 4rem;
          align-items: center;
          min-height: 80vh;
          position: relative;
          z-index: 2;
        }

        .content-area {
          color: white;
          padding: 2rem 0;
        }

        .content-header {
          margin-bottom: 3rem;
        }

        .badge {
          position: relative;
          display: inline-block;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.75rem 2rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 2rem;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .badge:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .badge-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shimmer 3s ease-in-out infinite;
        }

        .main-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin: 0;
          text-shadow: 2px 2px 20px rgba(0, 0, 0, 0.3);
          position: relative;
        }

        .title-underline {
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #ff6b6b, #feca57);
          border-radius: 2px;
          animation: expandWidth 2s ease-out 0.5s both;
        }

        .features-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(20px);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
          position: relative;
          overflow: hidden;
        }

        .feature-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1));
          transition: width 0.3s ease;
        }

        .feature-item:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateX(8px) translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .feature-item:hover::before {
          width: 100%;
        }

        .feature-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #ff6b6b, #feca57);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 1.5rem;
          flex-shrink: 0;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
          color: white;
        }

        .feature-text {
          font-size: 1.1rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.95);
          font-weight: 400;
        }

        .image-area {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .image-card {
          position: relative;
          padding: 2rem;
        }

        .image-container {
          position: relative;
          width: 280px;
          height: 380px;
          border-radius: 24px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          transform: rotate(-3deg);
          transition: all 0.5s ease;
        }

        .image-container:hover {
          transform: rotate(0deg) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
        }

        .main-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: all 0.5s ease;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .image-container:hover .image-overlay {
          opacity: 1;
        }

        .gradient-border {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3);
          border-radius: 26px;
          z-index: -1;
          animation: rotateBorder 4s linear infinite;
        }

        .power-badge {
          position: absolute;
          top: -10px;
          right: -20px;
          z-index: 10;
        }

        .power-badge-inner {
          background: linear-gradient(135deg, #4ecdc4, #44a08d);
          color: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-size: 1.25rem;
          font-weight: 700;
          box-shadow: 0 8px 25px rgba(78, 205, 196, 0.4);
          position: relative;
          overflow: hidden;
          transform: rotate(15deg);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .power-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: pulse 2s ease-in-out infinite;
        }

        .floating-element {
          position: absolute;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          backdrop-filter: blur(10px);
        }

        .element-1 {
          width: 60px;
          height: 60px;
          top: 20%;
          left: -30px;
          animation: float 8s ease-in-out infinite;
        }

        .element-2 {
          width: 40px;
          height: 40px;
          bottom: 30%;
          right: -20px;
          animation: float 6s ease-in-out infinite reverse;
        }

        .element-3 {
          width: 30px;
          height: 30px;
          top: 60%;
          left: -15px;
          animation: float 10s ease-in-out infinite;
        }

        /* Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        @keyframes expandWidth {
          from { width: 0; }
          to { width: 100px; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% { 
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          50% { 
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1.5);
          }
        }

        @keyframes rotateBorder {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .section-container {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }

          .main-title {
            font-size: 2.8rem;
          }

          .image-area {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .industry-section {
            padding: 1rem;
          }

          .main-title {
            font-size: 2.2rem;
          }

          .feature-item {
            padding: 1rem;
            margin-bottom: 1.5rem;
          }

          .feature-text {
            font-size: 1rem;
          }

          .image-container {
            width: 240px;
            height: 320px;
          }

          .power-badge-inner {
            padding: 0.75rem 1.5rem;
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .main-title {
            font-size: 1.8rem;
          }

          .section-container {
            gap: 2rem;
          }

          .image-container {
            width: 200px;
            height: 280px;
          }
        }
      `}</style>
    </div>
  );
};

export default IndustrySection;