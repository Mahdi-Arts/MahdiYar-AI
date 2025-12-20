
import React from 'react';
import { User } from 'lucide-react';

// Configuration for the Emoji-style avatars
export interface AvatarConfig {
  id: string;
  skinColor: string;
  features: {
    eyes: 'rolling' | 'wink' | 'cross' | 'hearts' | 'squeeze' | 'wink-circular' | 'happy' | 'angry';
    mouth: 'puckered' | 'laugh' | 'wavy' | 'gasp' | 'grimace' | 'tongue' | 'smile';
    brows: 'raised' | 'normal' | 'angry' | 'grey' | 'none';
    tear?: boolean;
    blush?: boolean;
  };
}

// 8 Specific Presets matching the provided images
export const AVATAR_PRESETS: AvatarConfig[] = [
  // 1. Dark Skin - Thinking/Rolling Eyes
  { 
    id: 'emoji:1', 
    skinColor: '#5D4037', 
    features: { eyes: 'rolling', mouth: 'puckered', brows: 'raised', blush: true } 
  },
  // 2. Yellow - Winking Happy
  { 
    id: 'emoji:2', 
    skinColor: '#FCD34D', 
    features: { eyes: 'wink', mouth: 'laugh', brows: 'normal', blush: false } 
  },
  // 3. Brown - Dizzy/Cross Eyes
  { 
    id: 'emoji:3', 
    skinColor: '#C27846', 
    features: { eyes: 'cross', mouth: 'laugh', brows: 'normal', blush: false } 
  },
  // 4. Yellow - Heart Eyes
  { 
    id: 'emoji:4', 
    skinColor: '#FCD34D', 
    features: { eyes: 'hearts', mouth: 'gasp', brows: 'raised', blush: false } 
  },
  // 5. Tan - Grimace
  { 
    id: 'emoji:5', 
    skinColor: '#FADCB8', 
    features: { eyes: 'squeeze', mouth: 'grimace', brows: 'angry', blush: false } 
  },
  // 6. Yellow - Tongue Out (Old/Silly)
  { 
    id: 'emoji:6', 
    skinColor: '#FCD34D', 
    features: { eyes: 'wink-circular', mouth: 'tongue', brows: 'grey', blush: false } 
  },
  // 7. Tan - Happy
  { 
    id: 'emoji:7', 
    skinColor: '#FADCB8', 
    features: { eyes: 'happy', mouth: 'smile', brows: 'normal', blush: false } 
  },
  // 8. Orange - Angry/Upset
  { 
    id: 'emoji:8', 
    skinColor: '#FB923C', 
    features: { eyes: 'angry', mouth: 'puckered', brows: 'angry', tear: true, blush: true } 
  },
];

const AvatarSvg: React.FC<{ config: AvatarConfig; size?: number | string }> = ({ config, size = '100%' }) => {
  const { skinColor, features } = config;
  const { eyes, mouth, brows, tear, blush } = features;

  return (
    <svg 
        viewBox="0 0 100 100" 
        width={size} 
        height={size} 
        xmlns="http://www.w3.org/2000/svg" 
        className="block"
    >
      {/* Face Shape - Squircle */}
      <rect x="0" y="0" width="100" height="100" fill={skinColor} />
      
      {/* Blush */}
      {blush && (
        <g fill="#D81B60" opacity="0.4">
          <circle cx="20" cy="65" r="8" />
          <circle cx="80" cy="65" r="8" />
        </g>
      )}

      {/* Eyebrows Group */}
      <g transform="translate(50, 30)" fill="none" stroke="#3E2723" strokeWidth="5" strokeLinecap="round">
         {brows === 'raised' && (
            <>
              <path d="M-25 0 Q -15 -10 -5 0" />
              <path d="M5 -5 Q 15 -15 25 -5" />
            </>
         )}
         {brows === 'normal' && (
            <>
              <path d="M-25 0 Q -15 -5 -5 0" />
              <path d="M5 0 Q 15 -5 25 0" />
            </>
         )}
         {brows === 'angry' && (
            <>
              <path d="M-28 -5 L -5 5" strokeWidth="6" />
              <path d="M5 5 L 28 -5" strokeWidth="6" />
            </>
         )}
         {brows === 'grey' && (
            <g stroke="#9CA3AF" strokeWidth="8">
               <path d="M-30 0 Q -15 -5 0 0" />
               <path d="M10 0 Q 25 -5 40 -5" />
            </g>
         )}
      </g>

      {/* Eyes Group */}
      <g transform="translate(50, 45)">
        {eyes === 'rolling' && (
            <g>
                <circle cx="-20" cy="0" r="10" fill="white" />
                <circle cx="-20" cy="-4" r="4" fill="#1F2937" />
                <circle cx="20" cy="0" r="10" fill="white" />
                <circle cx="20" cy="-4" r="4" fill="#1F2937" />
            </g>
        )}
        {eyes === 'wink' && (
             <g>
                <circle cx="-20" cy="0" r="6" fill="#3E2723" />
                <path d="M10 0 Q 20 -10 30 0" fill="none" stroke="#3E2723" strokeWidth="5" strokeLinecap="round" />
             </g>
        )}
        {eyes === 'wink-circular' && (
             <g>
                <path d="M-30 0 Q -20 -10 -10 0" fill="none" stroke="#3E2723" strokeWidth="5" strokeLinecap="round" />
                <circle cx="25" cy="0" r="10" fill="white" />
                <circle cx="25" cy="0" r="4" fill="#1F2937" />
             </g>
        )}
        {eyes === 'cross' && (
            <g stroke="#3E2723" strokeWidth="5" strokeLinecap="round">
                <path d="M-25 -5 L -15 5 M-15 -5 L -25 5" />
                <path d="M15 -5 L 25 5 M25 -5 L 15 5" />
            </g>
        )}
        {eyes === 'hearts' && (
            <g fill="#EF4444">
               <path transform="translate(-32, -8) scale(1.5)" d="M20 5 C 10 5 5 -5 20 -5 C 35 -5 30 5 20 5 Z" />
               <path transform="translate(8, -8) scale(1.5)" d="M20 5 C 10 5 5 -5 20 -5 C 35 -5 30 5 20 5 Z" />
            </g>
        )}
        {eyes === 'squeeze' && (
            <g fill="none" stroke="#3E2723" strokeWidth="5" strokeLinecap="round">
                <path d="M-28 0 Q -20 -10 -12 0" />
                <path d="M12 0 Q 20 -10 28 0" />
            </g>
        )}
        {eyes === 'happy' && (
             <g stroke="#3E2723" strokeWidth="5" strokeLinecap="round" fill="none">
                 <path d="M-28 0 Q -20 -10 -12 0" />
                 <path d="M12 0 Q 20 -10 28 0" />
             </g>
        )}
        {eyes === 'angry' && (
             <g>
                <circle cx="-20" cy="0" r="5" fill="#3E2723" />
                <circle cx="20" cy="0" r="5" fill="#3E2723" />
             </g>
        )}
      </g>

      {/* Mouth Group */}
      <g transform="translate(50, 70)">
         {mouth === 'puckered' && (
            <path d="M-10 0 Q 0 10 10 0 Q 0 5 -10 0" fill="none" stroke="#3E2723" strokeWidth="4" strokeLinecap="round" />
         )}
         {mouth === 'laugh' && (
             <g>
                <path d="M-20 -5 Q 0 20 20 -5 L 20 0 Q 0 25 -20 0 Z" fill="white" />
                <path d="M-20 -5 Q 0 20 20 -5" fill="none" stroke="#3E2723" strokeWidth="2" />
                <path d="M-15 0 Q 0 15 15 0" fill="#F472B6" />
             </g>
         )}
         {mouth === 'gasp' && (
             <ellipse cx="0" cy="5" rx="15" ry="12" fill="white" />
         )}
         {mouth === 'wavy' && (
             <path d="M-20 0 Q -10 10 0 0 T 20 0" fill="none" stroke="#3E2723" strokeWidth="4" strokeLinecap="round" />
         )}
         {mouth === 'grimace' && (
             <g>
                <rect x="-25" y="-10" width="50" height="20" rx="5" fill="white" stroke="#3E2723" strokeWidth="3" />
                <line x1="-25" y1="0" x2="25" y2="0" stroke="#3E2723" strokeWidth="2" />
                <line x1="-17" y1="-10" x2="-17" y2="10" stroke="#3E2723" strokeWidth="2" />
                <line x1="-8" y1="-10" x2="-8" y2="10" stroke="#3E2723" strokeWidth="2" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="#3E2723" strokeWidth="2" />
                <line x1="8" y1="-10" x2="8" y2="10" stroke="#3E2723" strokeWidth="2" />
                <line x1="17" y1="-10" x2="17" y2="10" stroke="#3E2723" strokeWidth="2" />
             </g>
         )}
         {mouth === 'tongue' && (
             <g>
                <path d="M-20 -5 Q 0 15 20 -5 Z" fill="white" stroke="#3E2723" strokeWidth="2"/>
                <path d="M-8 0 C -8 15, 8 15, 8 0 Z" fill="#EC4899" stroke="#3E2723" strokeWidth="2" transform="translate(0, 5)"/>
             </g>
         )}
         {mouth === 'smile' && (
             <path d="M-15 0 Q 0 15 15 0" fill="none" stroke="#3E2723" strokeWidth="5" strokeLinecap="round" />
         )}
      </g>
      
      {/* Tear Drop */}
      {tear && (
          <path d="M35 55 Q 35 65 40 65 Q 45 65 45 55 Q 40 45 35 55" fill="#60A5FA" transform="translate(-15, 0)"/>
      )}
    </svg>
  );
};

interface UserAvatarProps {
  avatarId?: string | null;
  className?: string;
  size?: number | string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ avatarId, className = '', size = 24 }) => {
  if (!avatarId) {
    return (
      <div className={`flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-2xl overflow-hidden ${className}`} style={{ width: size, height: size }}>
         <User size={typeof size === 'number' ? size * 0.6 : 20} strokeWidth={1.5} />
      </div>
    );
  }

  if (avatarId.startsWith('emoji:')) {
    const config = AVATAR_PRESETS.find(p => p.id === avatarId);
    if (config) {
        return (
            <div className={`overflow-hidden rounded-2xl ${className}`} style={{ width: size, height: size }}>
                 <AvatarSvg config={config} />
            </div>
        );
    }
  }

  // Fallback for old IDs or full image URLs
  return (
    <img 
        src={avatarId} 
        alt="Avatar" 
        className={`object-cover rounded-2xl ${className}`} 
        style={{ width: size, height: size }}
        // Simple error handling: hide the img tag if it fails to load
        onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
        }}
    />
  );
};
