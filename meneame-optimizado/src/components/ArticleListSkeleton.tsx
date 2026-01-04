interface ArticleListSkeletonProps {
  count?: number;
}

function ArticleCardSkeleton({ index }: { index: number }) {
  return (
    <div
      className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm animate-pulse"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Vote skeleton */}
      <div className="flex-shrink-0 flex flex-col items-center gap-2">
        <div className="w-6 h-6 bg-gray-200 rounded-lg" />
        <div className="w-12 h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg" />
        <div className="w-6 h-6 bg-gray-200 rounded-lg" />
      </div>

      {/* Content skeleton */}
      <div className="flex-1 min-w-0 space-y-3">
        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded-lg w-[85%]" />
          <div className="h-5 bg-gray-200 rounded-lg w-[60%]" />
        </div>

        {/* Excerpt */}
        <div className="space-y-1.5">
          <div className="h-3.5 bg-gray-100 rounded w-full" />
          <div className="h-3.5 bg-gray-100 rounded w-[90%]" />
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 pt-1">
          <div className="h-4 bg-gray-100 rounded-full w-20" />
          <div className="h-4 bg-gray-100 rounded-full w-16" />
          <div className="h-5 bg-gray-200 rounded-full w-24" />
          <div className="h-4 bg-gray-100 rounded-full w-28" />
        </div>
      </div>

      {/* Thumbnail skeleton */}
      <div className="hidden sm:block flex-shrink-0">
        <div className="w-[140px] h-[95px] bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl" />
      </div>
    </div>
  );
}

export default function ArticleListSkeleton({ count = 5 }: ArticleListSkeletonProps) {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, index) => (
        <ArticleCardSkeleton key={index} index={index} />
      ))}
    </div>
  );
}

// Skeleton pour la sidebar catégories
export function SidebarCategoriesSkeleton() {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 animate-pulse">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-5 h-5 bg-gray-200 rounded" />
        <div className="h-5 bg-gray-200 rounded w-24" />
      </div>
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2.5 px-3"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 bg-gray-300 rounded-full" />
              <div className="h-4 bg-gray-200 rounded w-20" />
            </div>
            <div className="h-4 bg-gray-100 rounded-full w-8" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Skeleton pour l'info box
export function SidebarInfoSkeleton() {
  return (
    <div className="bg-gradient-to-br from-[#1a1a2e] to-[#2d2d44] rounded-xl shadow-lg p-5 animate-pulse">
      <div className="h-5 bg-gray-700 rounded w-32 mb-3" />
      <div className="space-y-2 mb-5">
        <div className="h-3 bg-gray-700/50 rounded w-full" />
        <div className="h-3 bg-gray-700/50 rounded w-[90%]" />
        <div className="h-3 bg-gray-700/50 rounded w-[75%]" />
      </div>
      <div className="h-10 bg-gray-700 rounded-lg w-36" />
    </div>
  );
}

// Skeleton pour un article complet (page détail)
export function ArticleDetailSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-6 bg-gray-200 rounded-full w-24" />
          <div className="h-4 bg-gray-100 rounded w-32" />
        </div>
        <div className="space-y-3">
          <div className="h-8 bg-gray-200 rounded-lg w-[90%]" />
          <div className="h-8 bg-gray-200 rounded-lg w-[70%]" />
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-gray-100">
        <div className="h-4 bg-gray-100 rounded w-28" />
        <div className="h-4 bg-gray-100 rounded w-24" />
        <div className="h-4 bg-gray-100 rounded w-20" />
      </div>

      {/* Image */}
      <div className="w-full h-[400px] bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-8" />

      {/* Content */}
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 bg-gray-100 rounded w-full" />
            <div className="h-4 bg-gray-100 rounded w-[95%]" />
            <div className="h-4 bg-gray-100 rounded w-[88%]" />
          </div>
        ))}
      </div>
    </div>
  );
}
