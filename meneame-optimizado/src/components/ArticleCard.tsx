import Link from "next/link";
import Image from "next/image";
import { Article } from "@/lib/types";
import { formatTimeAgo, formatNumber } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  priority?: boolean; // Pour les premiers articles (LCP)
}

// Couleurs par catégorie pour les badges
const categoryColors: Record<string, string> = {
  tecnología: "bg-blue-100 text-blue-700 border-blue-200",
  política: "bg-red-100 text-red-700 border-red-200",
  ciencia: "bg-purple-100 text-purple-700 border-purple-200",
  actualidad: "bg-amber-100 text-amber-700 border-amber-200",
  cultura: "bg-pink-100 text-pink-700 border-pink-200",
  default: "bg-gray-100 text-gray-700 border-gray-200",
};

// Estimation du temps de lecture (200 mots/minute)
function getReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export default function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const voteClass = article.votes >= 100 ? "high" : "";
  const categoryColor = categoryColors[article.category.toLowerCase()] || categoryColors.default;
  const isTrending = article.votes >= 150;
  const readingTime = getReadingTime(article.content);

  return (
    <article className="group flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 relative">
      {/* Badge Trending */}
      {isTrending && (
        <div className="absolute -top-2 -right-2 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full shadow-md animate-pulse">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
            </svg>
            HOT
          </span>
        </div>
      )}

      {/* Vote badge */}
      <div className="flex-shrink-0 flex flex-col items-center gap-1">
        <button
          className="p-1.5 hover:bg-orange-50 rounded-lg transition-all duration-200 group/vote"
          aria-label="Votar positivo"
        >
          <svg
            className="w-5 h-5 text-gray-400 group-hover/vote:text-[#E35614] group-hover/vote:scale-110 transition-all duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
        <span className={`vote-badge ${voteClass} shadow-sm`}>
          {formatNumber(article.votes)}
        </span>
        <button
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-all duration-200 group/vote"
          aria-label="Votar negativo"
        >
          <svg
            className="w-5 h-5 text-gray-400 group-hover/vote:text-gray-600 group-hover/vote:scale-110 transition-all duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 min-w-0">
        {/* Titre */}
        <h2 className="text-lg font-semibold mb-1.5">
          <Link
            href={`/articulo/${article.id}`}
            className="text-gray-900 hover:text-[#E35614] transition-colors duration-200 line-clamp-2"
          >
            {article.title}
          </Link>
        </h2>

        {/* Résumé */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Meta infos */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
          <span className="flex items-center gap-1.5 hover:text-gray-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            {article.author}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {formatTimeAgo(article.publishedAt)}
          </span>
          {/* Temps de lecture */}
          <span className="flex items-center gap-1.5 text-[#E35614]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            {readingTime} min
          </span>
          <Link
            href={`/categoria/${article.category.toLowerCase()}`}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium hover:scale-105 transition-transform duration-200 ${categoryColor}`}
          >
            {article.category}
          </Link>
          <span className="flex items-center gap-1.5 hover:text-gray-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            {article.comments}
          </span>
          {/* Bouton partage */}
          <button
            className="flex items-center gap-1.5 hover:text-[#E35614] transition-colors ml-auto opacity-0 group-hover:opacity-100"
            aria-label="Compartir"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
            Compartir
          </button>
        </div>
      </div>

      {/* Thumbnail (si disponible) */}
      {article.thumbnail && (
        <div className="hidden sm:block flex-shrink-0 relative overflow-hidden rounded-xl">
          <Image
            src={article.thumbnail}
            alt=""
            width={140}
            height={95}
            className="rounded-xl object-cover group-hover:scale-105 transition-transform duration-300"
            loading={priority ? "eager" : "lazy"}
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
        </div>
      )}
    </article>
  );
}
