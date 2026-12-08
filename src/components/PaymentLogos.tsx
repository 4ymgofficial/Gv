import React from 'react';
import { BrandColors } from '../types';

export type PaymentMethodKey = 'zelle' | 'cashapp' | 'venmo' | 'applepay' | 'other';

export function normalizePaymentKey(label: string): PaymentMethodKey {
  const clean = label.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.includes('zelle')) return 'zelle';
  if (clean.includes('cashapp') || clean.includes('cash')) return 'cashapp';
  if (clean.includes('venmo')) return 'venmo';
  if (clean.includes('apple')) return 'applepay';
  return 'other';
}

export const PaymentMethodLogoMark: React.FC<{
  method: string;
  sizePx?: number | string;
}> = ({ method, sizePx = '3.2cqw' }) => {
  const key = normalizePaymentKey(method);

  if (key === 'zelle') {
    return (
      <svg
        viewBox="0 0 36 36"
        style={{ width: sizePx, height: sizePx }}
        className="shrink-0"
        aria-label="Zelle"
      >
        <rect x="1" y="1" width="34" height="34" rx="8" fill="#6D1ED4" />
        <path
          d="M17.2 7.5H19.4V10.1H24.6V12.5L14.3 23.3H24.9V26H19.4V28.6H17.2V26H11V23.5L21.2 12.8H11.4V10.1H17.2V7.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'cashapp') {
    return (
      <svg
        viewBox="0 0 36 36"
        style={{ width: sizePx, height: sizePx }}
        className="shrink-0"
        aria-label="Cash App"
      >
        <rect x="1" y="1" width="34" height="34" rx="8" fill="#00D632" />
        <path
          d="M23.5 13.4C22.4 12.2 20.6 11.4 18.6 11.3V9.1H16.6V11.3C13.7 11.6 11.9 13.4 11.9 15.8C11.9 18.3 13.8 19.6 17.2 20.2C19.8 20.7 20.6 21.4 20.6 22.6C20.6 23.9 19.3 24.7 17.5 24.7C15.6 24.7 14 23.9 12.9 22.7L11.2 24.7C12.5 26 14.4 26.9 16.6 27.1V29.3H18.6V27C21.8 26.7 23.8 24.8 23.8 22.2C23.8 19.5 21.9 18.3 18.4 17.6C15.9 17.1 15 16.6 15 15.4C15 14.3 16.1 13.5 17.8 13.5C19.4 13.5 20.8 14.1 21.9 15.1L23.5 13.4Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'venmo') {
    return (
      <svg
        viewBox="0 0 36 36"
        style={{ width: sizePx, height: sizePx }}
        className="shrink-0"
        aria-label="Venmo"
      >
        <rect x="1" y="1" width="34" height="34" rx="8" fill="#008CFF" />
        <path
          d="M25.6 9.8C26.4 11.1 26.8 12.4 26.8 14.1C26.8 19.4 22.3 26.3 18.6 31.1H11.5L8.7 10.6L15 10L16.5 22.1C18 19.7 19.8 15.9 19.8 13.2C19.8 11.7 19.5 10.7 19.1 9.9L25.6 9.8Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'applepay') {
    return (
      <svg
        viewBox="0 0 46 28"
        style={{ width: `calc(${sizePx} * 1.48)`, height: `calc(${sizePx} * 0.92)` }}
        className="shrink-0"
        aria-label="Apple Pay"
      >
        <rect x="0.75" y="0.75" width="44.5" height="26.5" rx="5.5" fill="#111111" stroke="#3A3A3C" strokeWidth="1" />
        {/* Apple Silhouette */}
        <path
          d="M14.7 10.4C15.2 9.8 15.5 9 15.4 8.2C14.7 8.3 13.8 8.7 13.3 9.3C12.8 9.8 12.5 10.6 12.6 11.4C13.4 11.5 14.2 11 14.7 10.4ZM15.5 11.6C14.4 11.5 13.4 12.2 12.9 12.2C12.4 12.2 11.6 11.6 10.7 11.6C9.6 11.6 8.5 12.3 7.9 13.3C6.7 15.4 7.6 18.5 8.8 20.2C9.4 21 10.1 21.9 11 21.9C11.9 21.8 12.2 21.3 13.2 21.3C14.2 21.3 14.5 21.9 15.4 21.8C16.3 21.8 16.9 21 17.5 20.1C18.2 19.1 18.5 18.2 18.5 18.1C18.4 18.1 16.6 17.4 16.6 15.2C16.6 13.4 18.1 12.5 18.1 12.5C17.3 11.3 16 11.6 15.5 11.6Z"
          fill="#FFFFFF"
        />
        <text
          x="21.5"
          y="18.3"
          fill="#FFFFFF"
          fontSize="9.8"
          fontWeight="600"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', sans-serif"
          letterSpacing="-0.2"
        >
          Pay
        </text>
      </svg>
    );
  }

  return (
    <span className="inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold bg-[#5D1F28] text-white">
      $
    </span>
  );
};

export const PaymentMethodBadge: React.FC<{
  method: string;
  colors: BrandColors;
  sansFont: string;
  compact?: boolean;
  scaleMod?: number;
}> = ({ method, colors, sansFont, compact = false, scaleMod = 1 }) => {
  const key = normalizePaymentKey(method);
  return (
    <div
      className="inline-flex items-center rounded-sm border shrink-0"
      style={{
        gap: compact ? '0.65cqw' : '0.85cqw',
        padding: compact ? '0.45cqw 0.9cqw' : '0.65cqw 1.15cqw',
        backgroundColor: '#FFFFFF',
        borderColor: colors.borderHairline,
      }}
    >
      <PaymentMethodLogoMark
        method={method}
        sizePx={compact ? `${2.3 * scaleMod}cqw` : `${2.7 * scaleMod}cqw`}
      />
      {key !== 'applepay' && (
        <span
          style={{
            fontFamily: sansFont,
            fontSize: compact ? `${1.75 * scaleMod}cqw` : `${1.95 * scaleMod}cqw`,
            fontWeight: 700,
            color: colors.deepAccent,
            letterSpacing: '0.01em',
          }}
        >
          {method}
        </span>
      )}
    </div>
  );
};
