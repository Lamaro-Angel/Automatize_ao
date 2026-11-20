interface Props {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
  position?: string;
}

/** Foto otimizada (WebP 640 e 1200 px) de public/img. */
export function Img({ name, alt, sizes = "(max-width: 720px) 90vw, 50vw", className, eager, position }: Props) {
  return (
    <img
      className={className}
      src={`/img/${name}-1200.webp`}
      srcSet={`/img/${name}-640.webp 640w, /img/${name}-1200.webp 1200w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
