export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = 'left',
  className = '',
}) {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex max-w-3xl flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={light ? 'hk-eyebrow-light' : 'hk-eyebrow'}>{eyebrow}</span>
      )}
      <h2
        className={`mt-3 font-serif text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.1rem] ${
          light ? 'text-cream' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed ${
            light ? 'text-cream/80' : 'text-charcoal/75'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
