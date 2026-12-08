import React from 'react';
import {
  FloralIllustrationAsset,
  FloralIllustrationId,
} from '../types';

export const FLORAL_ILLUSTRATIONS: FloralIllustrationAsset[] = [
  {
    id: 'crimson_botanical_rose',
    title: 'Botanical Crimson Rose',
    category: 'illustrations',
    description: 'Fine botanical ink engraving filled with warm crimson wash.',
    tags: ['Botanical', 'Crimson', 'Rose'],
  },
  {
    id: 'detailed_crimson_rose',
    title: 'Detailed Velvet Rose',
    category: 'illustrations',
    description: 'Multi-petal shaded crimson rose specimen with crisp tonal depth.',
    tags: ['Crimson', 'Detailed', 'Studio'],
  },
  {
    id: 'line_art_rose',
    title: 'Single-Weight Line-Art Rose',
    category: 'illustrations',
    description: 'Minimal continuous architectural line drawing of an open garden rose.',
    tags: ['Line Art', 'Minimal', 'Ink'],
  },
  {
    id: 'watercolor_red_rose',
    title: 'Watercolour Red Rose',
    category: 'illustrations',
    description: 'Translucent layered terracotta and burgundy pigment petals.',
    tags: ['Watercolour', 'Soft', 'Red Rose'],
  },
  {
    id: 'papercut_rose',
    title: 'Layered Paper-Cut Rose',
    category: 'illustrations',
    description: 'Dimensional paper-relief bloom with soft chiaroscuro drop shadows.',
    tags: ['Paper Cut', 'Editorial', '3D'],
  },
  {
    id: 'sculptural_3d_rose',
    title: '3D Sculptural Crimson Rose',
    category: 'illustrations',
    description: 'High-contrast tonal gradient bloom with dramatic highlight folds.',
    tags: ['Sculptural', 'Dramatic', 'Crimson'],
  },
  {
    id: 'delicate_stem',
    title: 'Delicate Botanical Stem',
    category: 'illustrations',
    description: 'Slender arching stem with paired veined leaves and bud.',
    tags: ['Stem', 'Botanical', 'Minimal'],
  },
  {
    id: 'illustrated_tulip',
    title: 'Illustrated French Tulip',
    category: 'illustrations',
    description: 'Graceful cupped French tulip with elongated botanical leaf.',
    tags: ['Tulip', 'Spring', 'Editorial'],
  },
  {
    id: 'illustrated_lily',
    title: 'Illustrated Oriental Lily',
    category: 'illustrations',
    description: 'Sculpted five-petal oriental lily with fine golden stamens.',
    tags: ['Lily', 'Brand Flower', 'Art'],
  },
  {
    id: 'babys_breath_sprig',
    title: "Baby's Breath Cloud Sprig",
    category: 'illustrations',
    description: 'Fine branching gypsophila sprig with tiny ivory star blossoms.',
    tags: ["Baby's Breath", 'Delicate', 'Filler'],
  },
  {
    id: 'blooming_branch',
    title: 'Blooming Rose Branch',
    category: 'illustrations',
    description: 'Asymmetric flowering rose bough sweeping from side margin.',
    tags: ['Branch', 'Asymmetric', 'Red Rose'],
  },
  {
    id: 'vintage_engraving',
    title: 'Vintage Botanical Engraving',
    category: 'illustrations',
    description: '19th-century etching hatch-shaded rose study.',
    tags: ['Engraving', 'Heritage', 'Line Art'],
  },
  {
    id: 'abstract_flower',
    title: 'Contemporary Abstract Rose',
    category: 'illustrations',
    description: 'Matisse-inspired organic crimson forms balanced by fine line work.',
    tags: ['Abstract', 'Modern', 'Editorial'],
  },
  {
    id: 'minimal_outline',
    title: 'Minimal Floral Outline',
    category: 'illustrations',
    description: 'Ultra-light twin stem contour outline for clean typography.',
    tags: ['Minimal', 'Outline', 'Negative Space'],
  },
  {
    id: 'layered_composition',
    title: 'Layered Rose & Eucalyptus',
    category: 'illustrations',
    description: 'Twin crimson roses paired with overlapping terracotta leaves.',
    tags: ['Layered', 'Bouquet', 'Crimson'],
  },
  {
    id: 'oversized_red_bloom',
    title: 'Dramatic Oversized Red Bloom',
    category: 'illustrations',
    description: 'Grand sweeping red garden rose designed for high-impact covers.',
    tags: ['Oversized', 'Red Rose', 'Statement'],
  },
  {
    id: 'corner_ornament',
    title: 'Floral Corner Ornament',
    category: 'decorative',
    description: 'Fine mitered botanical frame spray anchoring editorial corners.',
    tags: ['Corner', 'Frame', 'Ornament'],
  },
  {
    id: 'botanical_wreath',
    title: 'Tuscan Botanical Wreath',
    category: 'decorative',
    description: 'Balanced circular olive and rose spray framing monograms or dates.',
    tags: ['Wreath', 'Invitation', 'Crest'],
  },
  {
    id: 'small_leaf_accent',
    title: 'Fine Leaf Divider Accent',
    category: 'decorative',
    description: 'Compact symmetrical botanical sprig for editorial rule breaks.',
    tags: ['Divider', 'Minimal', 'Leaf'],
  },
  {
    id: 'ribbon_crest_flourish',
    title: 'Satin Ribbon Crest Line',
    category: 'decorative',
    description: 'Flowing silk ribbon curl drawn cleanly around fine botanical buds.',
    tags: ['Ribbon', 'Silk', 'Ornament'],
  },
  {
    id: 'rose_petals_scatter',
    title: 'Scattered Crimson Petals',
    category: 'petals_overlays',
    description: 'Asymmetric cluster of sculpted velvet red petals.',
    tags: ['Petals', 'Overlay', 'Motion'],
  },
  {
    id: 'floating_petal_cascade',
    title: 'Floating Petal Cascade',
    category: 'petals_overlays',
    description: 'Full-frame atmospheric drift of red and blush rose petals.',
    tags: ['Petals', 'Atmosphere', 'Cover'],
  },
];

export const ILLUSTRATION_TONE_PALETTE = {
  crimson: {
    primary: '#8B1E29',
    secondary: '#C46D53',
    deep: '#48151E',
    highlight: '#E2B4B2',
    stroke: '#5D1F28',
  },
  burgundy: {
    primary: '#5D1F28',
    secondary: '#8F3E48',
    deep: '#2E0E14',
    highlight: '#D6A4A8',
    stroke: '#361318',
  },
  gold: {
    primary: '#B8965A',
    secondary: '#D4B47B',
    deep: '#7D6031',
    highlight: '#F3E5C8',
    stroke: '#9E744B',
  },
  ivory: {
    primary: '#FAF6F0',
    secondary: '#F1C3AF',
    deep: '#C88A8E',
    highlight: '#FFFFFF',
    stroke: '#FAF6F0',
  },
};

export interface FloralIllustrationGraphicProps {
  id: FloralIllustrationId;
  tone?: 'crimson' | 'burgundy' | 'gold' | 'ivory';
  className?: string;
}

export const FloralIllustrationGraphic: React.FC<FloralIllustrationGraphicProps> = ({
  id,
  tone = 'crimson',
  className = 'w-full h-full',
}) => {
  const p = ILLUSTRATION_TONE_PALETTE[tone] || ILLUSTRATION_TONE_PALETTE.crimson;
  const uid = `gv_ill_${id}_${tone}`;

  switch (id) {
    case 'crimson_botanical_rose':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}_g`} cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor={p.highlight} stopOpacity="0.85" />
              <stop offset="48%" stopColor={p.primary} stopOpacity="0.95" />
              <stop offset="100%" stopColor={p.deep} stopOpacity="1" />
            </radialGradient>
          </defs>
          <path d="M110 135 C109 180 105 215 98 250" stroke={p.stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M107 188 C82 178 65 162 56 148 C78 148 97 162 107 188 Z" fill={p.secondary} fillOpacity="0.35" stroke={p.stroke} strokeWidth="1.4" />
          <path d="M104 205 C128 195 148 182 158 166 C135 168 118 184 104 205 Z" fill={p.secondary} fillOpacity="0.28" stroke={p.stroke} strokeWidth="1.4" />
          <path d="M110 42 C145 40 172 68 168 106 C164 140 136 160 110 158 C82 160 54 138 52 102 C50 66 76 42 110 42 Z" fill={`url(#${uid}_g)`} stroke={p.stroke} strokeWidth="1.5" />
          <path d="M74 86 C86 64 128 60 144 88 C154 110 138 138 112 138 C86 138 68 114 74 86 Z" fill={p.primary} fillOpacity="0.72" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M92 84 C105 70 128 76 130 96 C132 112 116 122 102 118 C88 114 84 96 92 84 Z" fill={p.deep} fillOpacity="0.75" stroke={p.highlight} strokeWidth="0.9" />
          <path d="M103 92 C110 85 120 90 118 98 C116 105 106 106 102 100" stroke={p.highlight} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'detailed_crimson_rose':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}_vel`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={p.primary} />
              <stop offset="55%" stopColor={p.deep} />
              <stop offset="100%" stopColor={p.primary} />
            </linearGradient>
          </defs>
          <path d="M120 32 C164 34 198 68 194 114 C192 158 158 196 120 198 C76 196 42 162 46 112 C48 68 80 34 120 32 Z" fill={`url(#${uid}_vel)`} />
          <path d="M62 116 C64 78 92 54 122 54 C156 54 182 82 178 122 C176 154 148 176 118 174 C82 174 60 150 62 116 Z" fill={p.primary} stroke={p.highlight} strokeWidth="0.9" strokeOpacity="0.55" />
          <path d="M80 112 C82 88 102 72 124 74 C148 76 162 96 158 122 C154 144 134 156 114 154 C92 152 78 134 80 112 Z" fill={p.deep} stroke={p.highlight} strokeWidth="1.1" strokeOpacity="0.65" />
          <path d="M98 110 C102 96 118 90 130 98 C142 106 140 124 126 132 C112 138 96 126 98 110 Z" fill={p.primary} stroke={p.highlight} strokeWidth="1" />
          <path d="M111 112 C114 104 126 105 127 114 C128 121 117 124 112 118" stroke={p.highlight} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'line_art_rose':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true">
          <path d="M110 148 C110 190 108 220 104 252" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M108 196 C86 192 66 176 58 158 C78 158 96 174 108 196 Z" stroke={p.stroke} strokeWidth="1.3" />
          <path d="M108 214 C132 206 152 192 162 172 C142 174 122 190 108 214 Z" stroke={p.stroke} strokeWidth="1.3" />
          <path d="M110 44 C148 44 176 74 172 110 C168 144 138 162 110 158 C78 158 50 138 50 104 C50 68 78 44 110 44 Z" stroke={p.stroke} strokeWidth="1.4" />
          <path d="M68 96 C78 66 122 56 148 80 C164 98 154 136 124 142 C96 148 62 126 68 96 Z" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M88 94 C98 76 126 76 136 94 C144 108 130 126 112 124 C94 122 82 108 88 94 Z" stroke={p.stroke} strokeWidth="1.15" />
          <path d="M104 98 C112 90 124 94 122 104 C120 112 108 112 106 105" stroke={p.stroke} strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );

    case 'watercolor_red_rose':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <circle cx="116" cy="116" r="78" fill={p.highlight} fillOpacity="0.32" />
          <ellipse cx="102" cy="108" rx="58" ry="52" transform="rotate(-18 102 108)" fill={p.secondary} fillOpacity="0.48" />
          <ellipse cx="134" cy="122" rx="54" ry="48" transform="rotate(22 134 122)" fill={p.primary} fillOpacity="0.52" />
          <ellipse cx="118" cy="100" rx="44" ry="40" fill={p.primary} fillOpacity="0.65" />
          <path d="M90 114 C94 90 118 82 136 92 C150 100 148 126 130 134 C112 142 88 130 90 114 Z" fill={p.deep} fillOpacity="0.58" />
          <path d="M106 112 C110 100 126 100 129 112 C131 122 114 128 108 120" stroke={p.highlight} strokeWidth="1.6" strokeOpacity="0.7" />
        </svg>
      );

    case 'papercut_rose':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <path d="M120 26 C168 28 206 66 202 118 C198 168 160 206 118 204 C70 202 36 164 38 116 C40 68 76 26 120 26 Z" fill={p.deep} fillOpacity="0.92" />
          <path d="M120 46 C158 48 186 78 182 118 C178 156 150 184 118 182 C82 180 56 152 58 116 C60 80 86 46 120 46 Z" fill={p.primary} />
          <path d="M120 68 C146 70 166 90 164 118 C162 144 142 162 118 160 C94 158 76 140 78 116 C80 92 96 68 120 68 Z" fill={p.secondary} />
          <path d="M120 88 C134 88 146 100 144 116 C142 130 130 140 118 138 C106 136 96 126 98 114 C100 102 108 88 120 88 Z" fill={p.highlight} />
          <circle cx="120" cy="114" r="11" fill={p.deep} />
        </svg>
      );

    case 'sculptural_3d_rose':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}_3d`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="40%" stopColor={p.primary} />
              <stop offset="100%" stopColor={p.deep} />
            </radialGradient>
          </defs>
          <path d="M46 122 C42 74 80 34 128 36 C174 38 202 80 196 128 C190 174 150 204 106 198 C66 194 48 160 46 122 Z" fill={`url(#${uid}_3d)`} />
          <path d="M68 116 C74 78 110 56 144 68 C174 80 176 126 154 154 C132 178 86 172 72 142" stroke={p.highlight} strokeWidth="2.2" strokeOpacity="0.55" />
          <path d="M90 114 C96 90 124 82 142 96 C158 108 150 138 130 144 C110 150 88 134 90 114 Z" fill={p.deep} fillOpacity="0.65" />
          <path d="M108 112 C114 102 128 104 130 114 C132 124 118 128 111 120" stroke={p.highlight} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'delicate_stem':
      return (
        <svg viewBox="0 0 180 280" fill="none" className={className} aria-hidden="true">
          <path d="M92 268 C88 200 96 135 84 44" stroke={p.stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M90 178 C62 168 42 150 36 134 C58 136 78 154 90 178 Z" fill={p.secondary} fillOpacity="0.24" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M90 142 C118 130 138 114 146 96 C124 98 104 116 90 142 Z" fill={p.secondary} fillOpacity="0.24" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M84 44 C72 30 74 16 86 14 C98 16 100 32 84 44 Z" fill={p.primary} stroke={p.stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'illustrated_tulip':
      return (
        <svg viewBox="0 0 180 280" fill="none" className={className} aria-hidden="true">
          <path d="M90 118 C92 178 90 228 86 266" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M87 248 C64 202 52 156 58 126 C72 158 80 198 87 248 Z" fill={p.secondary} fillOpacity="0.28" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M90 120 C62 114 54 78 66 42 C78 60 88 86 90 120 Z" fill={p.primary} fillOpacity="0.88" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M90 120 C118 114 126 78 114 42 C102 60 92 86 90 120 Z" fill={p.primary} fillOpacity="0.82" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M74 116 C70 84 78 50 90 30 C102 50 110 84 106 116 Z" fill={p.secondary} fillOpacity="0.72" stroke={p.stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'illustrated_lily':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <path d="M120 118 C96 76 104 38 120 22 C136 38 144 76 120 118 Z" fill={p.highlight} fillOpacity="0.75" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M120 118 C156 84 196 86 212 104 C194 122 158 132 120 118 Z" fill={p.highlight} fillOpacity="0.65" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M120 118 C152 148 168 186 156 208 C134 196 118 162 120 118 Z" fill={p.secondary} fillOpacity="0.55" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M120 118 C88 148 72 186 84 208 C106 196 122 162 120 118 Z" fill={p.secondary} fillOpacity="0.55" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M120 118 C84 84 44 86 28 104 C46 122 82 132 120 118 Z" fill={p.highlight} fillOpacity="0.65" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M120 118 L112 86 M120 118 L120 82 M120 118 L128 86" stroke={p.deep} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="112" cy="84" r="2.8" fill={p.primary} />
          <circle cx="120" cy="80" r="2.8" fill={p.primary} />
          <circle cx="128" cy="84" r="2.8" fill={p.primary} />
        </svg>
      );

    case 'babys_breath_sprig':
      return (
        <svg viewBox="0 0 200 260" fill="none" className={className} aria-hidden="true">
          <path d="M100 248 C98 188 100 132 102 68" stroke={p.stroke} strokeWidth="1.2" />
          <path d="M100 162 L62 110 M100 144 L140 94 M101 112 L74 62 M101 104 L132 56" stroke={p.stroke} strokeWidth="1" />
          {[
            [62, 110], [48, 96], [70, 92],
            [140, 94], [154, 78], [130, 76],
            [74, 62], [62, 46], [86, 44],
            [132, 56], [146, 42], [118, 38],
            [102, 68], [100, 32],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="6.5" fill={p.highlight} stroke={p.stroke} strokeWidth="0.9" />
              <circle cx={cx} cy={cy} r="2" fill={p.secondary} />
            </g>
          ))}
        </svg>
      );

    case 'corner_ornament':
      return (
        <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
          <path d="M16 150 C16 84 42 42 152 18" stroke={p.stroke} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M36 62 C26 42 36 22 58 26 C72 30 78 48 64 62 C52 72 40 70 36 62 Z" fill={p.primary} fillOpacity="0.82" stroke={p.stroke} strokeWidth="1.1" />
          <path d="M76 34 C94 26 112 22 126 30 C110 38 94 40 76 34 Z" fill={p.secondary} fillOpacity="0.45" stroke={p.stroke} strokeWidth="1" />
          <path d="M24 88 C18 106 20 124 28 136 C34 118 32 104 24 88 Z" fill={p.secondary} fillOpacity="0.45" stroke={p.stroke} strokeWidth="1" />
        </svg>
      );

    case 'rose_petals_scatter':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <path d="M46 72 C64 56 90 64 88 88 C86 108 58 110 46 92 Z" fill={p.primary} fillOpacity="0.88" />
          <path d="M148 50 C174 44 192 66 178 88 C166 106 140 94 148 50 Z" fill={p.deep} fillOpacity="0.82" />
          <path d="M104 128 C126 116 148 132 138 156 C128 176 96 164 104 128 Z" fill={p.secondary} fillOpacity="0.72" />
          <path d="M166 158 C188 148 210 166 196 188 C182 206 154 190 166 158 Z" fill={p.primary} fillOpacity="0.84" />
          <path d="M52 170 C74 162 88 182 76 202 C64 216 42 200 52 170 Z" fill={p.highlight} fillOpacity="0.78" />
        </svg>
      );

    case 'blooming_branch':
      return (
        <svg viewBox="0 0 260 220" fill="none" className={className} aria-hidden="true">
          <path d="M14 176 C72 152 138 108 232 48" stroke={p.stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M88 138 C78 112 96 86 122 92 C142 98 148 124 130 138 C114 150 94 148 88 138 Z" fill={p.primary} stroke={p.stroke} strokeWidth="1.2" />
          <path d="M158 92 C152 70 172 52 192 60 C206 68 206 90 190 100 C174 108 162 102 158 92 Z" fill={p.secondary} stroke={p.stroke} strokeWidth="1.1" />
          <path d="M54 158 C48 136 62 118 76 126 C70 144 64 154 54 158 Z" fill={p.highlight} stroke={p.stroke} strokeWidth="1" />
        </svg>
      );

    case 'botanical_wreath':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="120" r="88" stroke={p.stroke} strokeWidth="1.1" strokeOpacity="0.65" />
          <circle cx="120" cy="120" r="80" stroke={p.secondary} strokeWidth="0.7" strokeDasharray="3 4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 120 120)`}>
              <path d="M120 32 C128 24 140 26 144 34 C134 40 126 38 120 32 Z" fill={p.secondary} fillOpacity="0.45" stroke={p.stroke} strokeWidth="0.9" />
            </g>
          ))}
          <circle cx="120" cy="208" r="10" fill={p.primary} stroke={p.stroke} strokeWidth="1" />
          <circle cx="102" cy="204" r="6" fill={p.highlight} stroke={p.stroke} strokeWidth="0.9" />
          <circle cx="138" cy="204" r="6" fill={p.highlight} stroke={p.stroke} strokeWidth="0.9" />
        </svg>
      );

    case 'vintage_engraving':
      return (
        <svg viewBox="0 0 220 240" fill="none" className={className} aria-hidden="true">
          <path d="M110 142 C108 186 106 218 102 232" stroke={p.stroke} strokeWidth="1.4" />
          <path d="M110 46 C148 48 176 78 170 116 C164 146 136 162 108 158 C78 154 54 128 56 96 C58 64 82 46 110 46 Z" stroke={p.stroke} strokeWidth="1.3" />
          {[62, 72, 82, 92, 102, 112, 122, 132].map((y) => (
            <line key={y} x1="68" y1={y} x2="152" y2={y + 6} stroke={p.stroke} strokeWidth="0.55" strokeOpacity="0.45" />
          ))}
          <path d="M84 96 C96 74 130 74 140 98 C146 116 126 136 106 130 C86 124 78 110 84 96 Z" stroke={p.stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'abstract_flower':
      return (
        <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
          <path d="M52 110 C38 64 82 32 122 52 C164 38 196 78 176 118 C194 156 154 192 116 172 C76 190 42 154 52 110 Z" fill={p.primary} fillOpacity="0.88" />
          <circle cx="114" cy="112" r="24" fill={p.highlight} />
          <path d="M56 120 C78 68 154 62 170 112" stroke={p.stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'minimal_outline':
      return (
        <svg viewBox="0 0 200 260" fill="none" className={className} aria-hidden="true">
          <path d="M100 248 C100 184 100 138 100 84" stroke={p.stroke} strokeWidth="1.15" />
          <path d="M100 84 C76 72 68 42 86 24 C100 36 104 58 100 84 Z" stroke={p.stroke} strokeWidth="1.15" />
          <path d="M100 84 C124 72 132 42 114 24 C100 36 96 58 100 84 Z" stroke={p.stroke} strokeWidth="1.15" />
          <path d="M100 154 C74 144 62 126 58 112" stroke={p.stroke} strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );

    case 'layered_composition':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <path d="M84 134 C56 116 48 82 68 58 C92 48 122 68 120 100 C118 126 100 140 84 134 Z" fill={p.deep} />
          <path d="M148 122 C176 108 192 78 176 52 C154 40 124 58 124 90 C124 114 134 128 148 122 Z" fill={p.primary} />
          <circle cx="118" cy="146" r="42" fill={p.secondary} fillOpacity="0.92" />
          <circle cx="118" cy="146" r="22" fill={p.highlight} fillOpacity="0.88" />
        </svg>
      );

    case 'oversized_red_bloom':
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="120" r="102" fill={p.deep} fillOpacity="0.95" />
          <circle cx="120" cy="120" r="80" fill={p.primary} />
          <path d="M56 120 C58 80 92 52 132 58 C170 64 190 98 182 136 C174 170 134 188 96 176" stroke={p.highlight} strokeWidth="2.4" strokeOpacity="0.65" />
          <circle cx="122" cy="118" r="34" fill={p.deep} stroke={p.highlight} strokeWidth="1.5" strokeOpacity="0.7" />
        </svg>
      );

    case 'small_leaf_accent':
      return (
        <svg viewBox="0 0 200 60" fill="none" className={className} aria-hidden="true">
          <line x1="16" y1="30" x2="78" y2="30" stroke={p.stroke} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="122" y1="30" x2="184" y2="30" stroke={p.stroke} strokeWidth="1" strokeOpacity="0.6" />
          <path d="M100 30 C92 18 82 16 78 24 C86 30 94 30 100 30 Z" fill={p.primary} />
          <path d="M100 30 C108 18 118 16 122 24 C114 30 106 30 100 30 Z" fill={p.secondary} />
          <circle cx="100" cy="34" r="3" fill={p.deep} />
        </svg>
      );

    case 'ribbon_crest_flourish':
      return (
        <svg viewBox="0 0 220 140" fill="none" className={className} aria-hidden="true">
          <path d="M24 98 C66 56 110 88 110 54 C110 88 154 56 196 98" stroke={p.stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M110 54 C84 28 54 44 68 64 C82 78 102 64 110 54 Z" fill={p.secondary} fillOpacity="0.35" stroke={p.stroke} strokeWidth="1.3" />
          <path d="M110 54 C136 28 166 44 152 64 C138 78 118 64 110 54 Z" fill={p.secondary} fillOpacity="0.35" stroke={p.stroke} strokeWidth="1.3" />
          <circle cx="110" cy="54" r="5" fill={p.primary} />
        </svg>
      );

    case 'floating_petal_cascade':
    default:
      return (
        <svg viewBox="0 0 240 280" fill="none" className={className} aria-hidden="true">
          <path d="M36 42 C52 30 70 40 62 58 C54 72 32 62 36 42 Z" fill={p.primary} fillOpacity="0.72" />
          <path d="M188 64 C206 54 220 70 208 88 C196 102 178 86 188 64 Z" fill={p.secondary} fillOpacity="0.62" />
          <path d="M28 164 C46 154 64 170 52 188 C40 202 20 186 28 164 Z" fill={p.highlight} fillOpacity="0.74" />
          <path d="M182 198 C202 184 222 200 208 220 C196 238 172 220 182 198 Z" fill={p.primary} fillOpacity="0.78" />
          <path d="M114 236 C132 224 148 238 136 254 C124 268 106 252 114 236 Z" fill={p.deep} fillOpacity="0.65" />
        </svg>
      );
  }
};
