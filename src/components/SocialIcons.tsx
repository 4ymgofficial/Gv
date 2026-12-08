import React from 'react';

export type SocialPlatformKey =
  | 'instagram'
  | 'tiktok'
  | 'pinterest'
  | 'facebook'
  | 'whatsapp';

interface SocialIconProps {
  platform: SocialPlatformKey;
  className?: string;
  color?: string;
}

/**
 * Crisp inline vector social media brand marks designed for both UI chrome and SVG/PNG/PDF exports.
 */
export const SocialPlatformIcon: React.FC<SocialIconProps> = ({
  platform,
  className = 'w-4 h-4',
  color = 'currentColor',
}) => {
  switch (platform) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5.5"
            stroke={color}
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="4.2" stroke={color} strokeWidth="1.8" />
          <circle cx="17.3" cy="6.7" r="1.25" fill={color} />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.5 3.5V14.6C14.5 16.9 12.6 18.8 10.3 18.8C8 18.8 6.1 16.9 6.1 14.6C6.1 12.3 8 10.4 10.3 10.4C10.8 10.4 11.2 10.5 11.7 10.6"
            stroke={color}
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 3.5C15.1 6.1 17.1 8 19.6 8.3"
            stroke={color}
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.75" />
          <path
            d="M10.4 19.8L11.7 14.3M11.7 14.3C12.2 14.7 12.9 14.9 13.7 14.9C16 14.9 17.4 12.8 17.4 10.4C17.4 7.8 15.3 6.2 12.4 6.2C9.2 6.2 7.2 8.4 7.2 11C7.2 12.4 7.8 13.4 8.7 13.9"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.75" />
          <path
            d="M13.5 21V13H16L16.4 10H13.5V8.4C13.5 7.4 14 6.9 15.1 6.9H16.5V4.4C15.9 4.3 15.1 4.2 14.3 4.2C11.9 4.2 10.5 5.6 10.5 8.1V10H8.2V13H10.5V21"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8C6.9 2.8 2.8 6.9 2.8 12C2.8 13.8 3.3 15.5 4.2 16.9L3.1 20.9L7.2 19.8C8.6 20.6 10.2 21.1 12 21.1C17.1 21.1 21.2 17 21.2 12C21.2 6.9 17.1 2.8 12 2.8Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.1 8.8C8.9 8.4 8.7 8.4 8.4 8.4C8.1 8.4 7.7 8.6 7.5 9C7.2 9.4 7.1 10.3 7.5 11.4C8.1 13.1 9.8 15 11.9 15.9C13.2 16.5 14.1 16.4 14.8 16.1C15.4 15.8 15.8 15.1 15.9 14.6C16 14.2 15.9 14 15.6 13.8L14 13.1C13.8 13 13.5 13 13.3 13.3L12.7 14C12.5 14.2 12.2 14.2 11.9 14.1C11.2 13.8 10.2 12.9 9.8 12.1C9.7 11.9 9.7 11.6 9.9 11.4L10.4 10.8C10.6 10.5 10.6 10.2 10.5 10L9.8 8.4"
            fill={color}
          />
        </svg>
      );
  }
};
