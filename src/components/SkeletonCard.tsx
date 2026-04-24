export function SkeletonCard() {
  return (
    <div className="border border-white/10 bg-white/[0.035] p-4">
      <div className="aspect-[4/5] shimmer" />
      <div className="mt-5 h-4 w-24 shimmer" />
      <div className="mt-4 h-8 w-3/4 shimmer" />
      <div className="mt-3 h-4 w-1/2 shimmer" />
    </div>
  );
}
