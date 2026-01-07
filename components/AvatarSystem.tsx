
import React from 'react';

interface IslamicAvatarProps {
  id: string; // Used to seed the pattern
  size?: number | string;
  className?: string;
  type: 'user' | 'bot';
}

export const IslamicAvatar: React.FC<IslamicAvatarProps> = ({ id, size = 40, className = '', type }) => {
  
  // Simple pseudo-random color generator based on ID
  const getColor = (str: string, sat: number, light: number) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash % 360);
    return `hsl(${hue}, ${sat}%, ${light}%)`;
  };

  const mainColor = type === 'bot' ? '#0d4a3b' : getColor(id, 60, 40); // Islamic Dark Green for bot, random for user
  const accentColor = type === 'bot' ? '#b59f73' : getColor(id, 70, 70); // Gold for bot

  return (
    <div className={`overflow-hidden rounded-full ${className}`} style={{ width: size, height: size }}>
       <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full bg-gray-100 dark:bg-gray-800">
          {type === 'bot' ? (
             /* Bot: 8-Pointed Star (Shamse) */
             <g transform="translate(50,50)">
                 <circle r="50" fill={mainColor} />
                 {/* Outer Star */}
                 <path d="M0 -35 L 10 -10 L 35 0 L 10 10 L 0 35 L -10 10 L -35 0 L -10 -10 Z" fill={accentColor} />
                 {/* Inner geometric details */}
                 <circle r="15" fill={mainColor} />
                 <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" fill={accentColor} />
             </g>
          ) : (
             /* User: Geometric Rosette */
             <g transform="translate(50,50)">
                 <circle r="50" fill={mainColor} opacity="0.1" />
                 <circle r="45" fill="none" stroke={mainColor} strokeWidth="2" />
                 {/* 6-fold symmetry */}
                 {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                    <g key={i} transform={`rotate(${angle})`}>
                       <path d="M0 0 L 0 -40 Q 15 -25 0 0" fill={accentColor} opacity="0.6" />
                       <path d="M0 0 L 0 -40 Q -15 -25 0 0" fill={mainColor} opacity="0.8" />
                    </g>
                 ))}
                 <circle r="8" fill="white" />
             </g>
          )}
       </svg>
    </div>
  );
};

export const UserAvatar: React.FC<{ avatarId?: string, className?: string, size?: number }> = ({ avatarId, className, size }) => {
    return <IslamicAvatar id={avatarId || 'guest'} type="user" className={className} size={size} />;
};
