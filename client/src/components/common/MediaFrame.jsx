/**
 * Honest media wrapper: lazy-loads images, avoids layout shift via aspect ratio,
 * and displays a subtle transparent label when an asset is a regional preview visual
 * rather than an owner-supplied photograph of the exact village.
 */
export default function MediaFrame({
  src,
  alt,
  aspect = 'aspect-[16/10]',
  isPlaceholder = false,
  placeholderText = 'Regional concept visual · Owner photo pending',
  className = '',
  imgClassName = '',
  eager = false,
}) {
  return (
    <div className={`relative overflow-hidden bg-forest-deep/10 ${aspect} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
      {isPlaceholder && (
        <span
          className="absolute bottom-2.5 left-2.5 bg-forest-deep/75 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-cream/90 backdrop-blur-sm"
          title="Representative Kumaon visual shown until verified owner photography is uploaded."
        >
          {placeholderText}
        </span>
      )}
    </div>
  );
}
