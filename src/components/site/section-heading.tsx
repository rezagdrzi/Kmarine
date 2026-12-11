'use client';

/**
 * Consistent section heading for the ABC Marine design system.
 * Eyebrow label (navy on light sections, gold on dark) + title + champagne gold underline bar + optional description.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            light ? 'text-gold' : 'text-navy'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-3 block h-1 w-14 rounded-full bg-gold ${
          centered ? 'mx-auto' : ''
        }`}
        aria-hidden
      />
      {description && (
        <p
          className={`mt-4 text-base ${
            light ? 'text-mist/80' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
