import Image from "next/image";

/**
 * The Faropaso mark: a white ring with a violet disk (public/brand/faropaso-mark.png, transparent). It is built
 * for dark surfaces, which is where the brand sits in this design (the nav pill, the footer, the contact page).
 * Decorative: the wordmark next to it always carries the name.
 */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      className={`logo-mark ${className}`.trim()}
      src="/brand/faropaso-mark.png"
      width={size * 2}
      height={size * 2}
      sizes={`${size}px`}
      alt=""
      aria-hidden="true"
      style={{ width: size, height: size }}
      priority
    />
  );
}
