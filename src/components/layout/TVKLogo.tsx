import Image from 'next/image';
import { cn } from '@/lib/utils';

export function TVKLogo({ 
  width, 
  height, 
  className 
}: { 
  width?: number; 
  height?: number; 
  className?: string;
}) {
  const hasDims = width !== undefined && height !== undefined;

  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-md border border-accent/70 bg-primary shadow-[0_0_0_1px_rgba(255,255,255,0.12)]",
        !hasDims && "w-[68px] h-[44px]",
        className
      )}
      style={hasDims ? { width: `${width}px`, height: `${height}px` } : undefined}
    >
      <Image
        src="/images/tvk-logo.webp"
        alt="Tamilaga Vettri Kazhagam logo"
        fill
        sizes={hasDims ? `${width}px` : "(max-width: 768px) 68px, 68px"}
        className="object-contain"
        priority
      />
    </span>
  );
}

