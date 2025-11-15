// Color palette definitions for confetti
export type ColorPaletteName = 'rainbow' | 'pastel' | 'gold' | 'cool' | 'warm' | 'neon';

export interface ColorPalette {
  name: ColorPaletteName;
  displayName: string;
  colors: string[];
  description: string;
}

export const colorPalettes: Record<ColorPaletteName, ColorPalette> = {
  rainbow: {
    name: 'rainbow',
    displayName: 'Rainbow',
    colors: [
      '#FF6B6B', // Red
      '#FF8E53', // Orange
      '#FFC93C', // Yellow
      '#6BCB77', // Green
      '#4D96FF', // Blue
      '#9D84B7', // Purple
      '#FF6B9D', // Pink
    ],
    description: 'Vibrant rainbow colors',
  },
  pastel: {
    name: 'pastel',
    displayName: 'Pastel',
    colors: [
      '#FFB3BA', // Pastel pink
      '#FFDFBA', // Pastel peach
      '#FFFFBA', // Pastel yellow
      '#BAFFC9', // Pastel green
      '#BAE1FF', // Pastel blue
      '#E0BBE4', // Pastel purple
      '#FFC8DD', // Pastel rose
    ],
    description: 'Soft pastel shades',
  },
  gold: {
    name: 'gold',
    displayName: 'Gold',
    colors: [
      '#FFD700', // Gold
      '#FFA500', // Orange
      '#FFD700', // Gold
      '#FFDF00', // Golden yellow
      '#FFBF00', // Amber
      '#FF8C00', // Dark orange
      '#FFE4B5', // Moccasin
    ],
    description: 'Luxurious gold tones',
  },
  cool: {
    name: 'cool',
    displayName: 'Cool',
    colors: [
      '#00D9FF', // Cyan
      '#0096FF', // Azure
      '#6366F1', // Indigo
      '#8B5CF6', // Purple
      '#06B6D4', // Teal
      '#3B82F6', // Blue
      '#A855F7', // Violet
    ],
    description: 'Cool blue and purple tones',
  },
  warm: {
    name: 'warm',
    displayName: 'Warm',
    colors: [
      '#FF4D4D', // Red
      '#FF6B35', // Orange red
      '#F77F00', // Orange
      '#FF9E00', // Amber
      '#FFB627', // Yellow orange
      '#FCBF49', // Golden
      '#FF6F61', // Coral
    ],
    description: 'Warm red and orange tones',
  },
  neon: {
    name: 'neon',
    displayName: 'Neon',
    colors: [
      '#FF10F0', // Neon pink
      '#00F0FF', // Neon cyan
      '#00FF41', // Neon green
      '#FFFF00', // Neon yellow
      '#FF006E', // Neon magenta
      '#8338EC', // Neon purple
      '#FB5607', // Neon orange
    ],
    description: 'Bright neon colors',
  },
};

// Get colors array by palette name
export function getColorsByPalette(paletteName: ColorPaletteName): string[] {
  return colorPalettes[paletteName].colors;
}

// Get all palette names
export function getPaletteNames(): ColorPaletteName[] {
  return Object.keys(colorPalettes) as ColorPaletteName[];
}

// Get palette by name
export function getPalette(name: ColorPaletteName): ColorPalette {
  return colorPalettes[name];
}

// Default palette
export const defaultPalette: ColorPaletteName = 'rainbow';
