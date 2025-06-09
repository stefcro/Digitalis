export default function CaucasianMalePortrait() {
  return (
    <svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="64" cy="64" r="64" fill="#f8fafc"/>
      
      {/* Face */}
      <ellipse cx="64" cy="68" rx="28" ry="32" fill="#fdbcb4"/>
      
      {/* Hair */}
      <path d="M36 45 C36 30, 50 25, 64 25 C78 25, 92 30, 92 45 C92 40, 88 35, 84 35 C80 35, 76 38, 72 38 C68 38, 60 38, 56 38 C52 38, 48 35, 44 35 C40 35, 36 40, 36 45 Z" fill="#8b4513"/>
      
      {/* Eyes */}
      <ellipse cx="55" cy="62" rx="3" ry="2" fill="white"/>
      <ellipse cx="73" cy="62" rx="3" ry="2" fill="white"/>
      <circle cx="55" cy="62" r="1.5" fill="#2d3748"/>
      <circle cx="73" cy="62" r="1.5" fill="#2d3748"/>
      
      {/* Glasses */}
      <circle cx="55" cy="62" r="8" fill="none" stroke="#374151" strokeWidth="2"/>
      <circle cx="73" cy="62" r="8" fill="none" stroke="#374151" strokeWidth="2"/>
      <line x1="63" y1="62" x2="65" y2="62" stroke="#374151" strokeWidth="2"/>
      <line x1="47" y1="58" x2="44" y2="56" stroke="#374151" strokeWidth="2"/>
      <line x1="81" y1="58" x2="84" y2="56" stroke="#374151" strokeWidth="2"/>
      
      {/* Eyebrows */}
      <path d="M48 56 Q55 54 62 56" stroke="#8b4513" strokeWidth="2" fill="none"/>
      <path d="M66 56 Q73 54 80 56" stroke="#8b4513" strokeWidth="2" fill="none"/>
      
      {/* Nose */}
      <path d="M64 68 L62 74 L64 75 L66 74 Z" fill="#f4a28c"/>
      
      {/* Mouth */}
      <path d="M58 82 Q64 85 70 82" stroke="#d69e2e" strokeWidth="2" fill="none"/>
      
      {/* Facial hair - light stubble */}
      <path d="M54 88 Q64 92 74 88 Q74 95 64 98 Q54 95 54 88" fill="#d4a574" opacity="0.3"/>
      
      {/* Shirt */}
      <rect x="44" y="100" width="40" height="28" fill="#2563eb"/>
      <path d="M44 100 Q64 95 84 100 L84 128 L44 128 Z" fill="#2563eb"/>
      
      {/* Collar */}
      <path d="M54 100 L64 110 L74 100" fill="white" stroke="#e5e7eb" strokeWidth="1"/>
    </svg>
  );
}