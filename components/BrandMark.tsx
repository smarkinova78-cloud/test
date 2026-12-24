export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3" y="3" width="34" height="34" fill="none" stroke="#D92E3E" strokeWidth="1.5" />
      <path d="M12 27 L20 11 L28 27" fill="none" stroke="#F5F5F5" strokeWidth="1.6" />
      <path d="M15 21 H25" stroke="#D92E3E" strokeWidth="1.6" />
    </svg>
  );
}
