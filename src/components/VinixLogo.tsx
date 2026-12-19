interface VinixLogoProps {
  variant?: 'header' | 'footer';
}

export function VinixLogo({ variant = 'header' }: VinixLogoProps) {
  if (variant === 'footer') {
    return (
      <span className="inline-flex items-center justify-center rounded-md bg-white px-3.5 py-2 shadow-sm">
        <img
          src="/assets/vinix/vinix-logo.png"
          alt="VINIX7 Official Logo"
          className="h-[22px] w-auto object-contain select-none"
          draggable={false}
        />
      </span>
    );
  }

  return (
    <img
      src="/assets/vinix/vinix-logo.png"
      alt="VINIX7 Official Logo"
      className="h-[21px] w-auto object-contain select-none mix-blend-multiply"
      draggable={false}
    />
  );
}
