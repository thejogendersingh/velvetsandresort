import velvetLogoDark from '../../assets/logo-velvet.png';
import velvetLogoWhite from '../../assets/logo-velvet-white.png';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <img
      src={isLight ? velvetLogoWhite : velvetLogoDark}
      alt="Velvet Sand Resort"
      className={`w-auto object-contain transition-all duration-300 select-none ${
        compact ? 'h-9 sm:h-10' : 'h-10 sm:h-12 md:h-13'
      }`}
    />
  );
}
