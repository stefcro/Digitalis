export default function ProfessionalPortrait() {
  return (
    <svg width="128" height="128" viewBox="0 0 128 128" className="w-32 h-32 rounded-full">
      <defs>
        <radialGradient id="bgGradient" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </radialGradient>
        <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a5568" />
          <stop offset="100%" stopColor="#2d3748" />
        </linearGradient>
        <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef5e7" />
          <stop offset="100%" stopColor="#f6e6d3" />
        </linearGradient>
        <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3182ce" />
          <stop offset="100%" stopColor="#2c5aa0" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <circle cx="64" cy="64" r="64" fill="url(#bgGradient)" />
      
      {/* Shirt/Collar */}
      <path d="M20 128 Q64 100 108 128 L108 128 L20 128 Z" fill="url(#shirtGradient)" />
      <path d="M35 110 Q64 95 93 110 L93 115 Q64 105 35 115 Z" fill="#2c5aa0" />
      
      {/* Neck */}
      <ellipse cx="64" cy="95" rx="12" ry="18" fill="url(#skinGradient)" />
      
      {/* Face */}
      <ellipse cx="64" cy="70" rx="22" ry="26" fill="url(#skinGradient)" />
      
      {/* Hair */}
      <path d="M42 50 Q50 35 64 38 Q78 35 86 50 Q88 55 85 65 Q82 45 64 45 Q46 45 43 65 Q40 55 42 50 Z" fill="url(#hairGradient)" />
      
      {/* Eyes */}
      <ellipse cx="57" cy="65" rx="3" ry="2" fill="#2d3748" />
      <ellipse cx="71" cy="65" rx="3" ry="2" fill="#2d3748" />
      <circle cx="57.5" cy="64.5" r="0.8" fill="#ffffff" />
      <circle cx="71.5" cy="64.5" r="0.8" fill="#ffffff" />
      
      {/* Eyebrows */}
      <path d="M52 60 Q57 58 62 60" stroke="#4a5568" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M66 60 Q71 58 76 60" stroke="#4a5568" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* Nose */}
      <path d="M64 68 Q65 72 64 75" stroke="#e2c9b3" strokeWidth="1" fill="none" strokeLinecap="round" />
      
      {/* Mouth */}
      <path d="M60 80 Q64 83 68 80" stroke="#d69e2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* Glasses */}
      <circle cx="57" cy="65" r="8" fill="none" stroke="#4a5568" strokeWidth="1.5" />
      <circle cx="71" cy="65" r="8" fill="none" stroke="#4a5568" strokeWidth="1.5" />
      <line x1="65" y1="65" x2="63" y2="65" stroke="#4a5568" strokeWidth="1.5" />
      <path d="M49 63 Q47 62 45 63" stroke="#4a5568" strokeWidth="1.5" fill="none" />
      <path d="M79 63 Q81 62 83 63" stroke="#4a5568" strokeWidth="1.5" fill="none" />
      
      {/* Subtle shadows for depth */}
      <ellipse cx="64" cy="75" rx="18" ry="3" fill="#000000" fillOpacity="0.1" />
    </svg>
  );
}