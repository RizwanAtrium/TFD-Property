import { SkeletonCard } from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#06101f] px-5 pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="h-6 w-44 shimmer" />
        <div className="mt-5 h-20 max-w-3xl shimmer" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
