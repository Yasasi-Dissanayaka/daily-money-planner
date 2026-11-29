import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export default function BrandLogo({ size = 64, className = "" }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/moneymate-logo.png"
        alt="MoneyMate piggy bank logo"
        width={size}
        height={size}
        priority
        className="h-full w-full object-contain"
        style={{ position: "relative", top: 1, transform: "scale(1.65)" }}
      />
    </span>
  );
}
