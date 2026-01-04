import { Suspense } from "react";
import ArticleCard from "@/components/ArticleCard";
import ArticleListSkeleton from "@/components/ArticleListSkeleton";
import { getPopularArticles, categories } from "@/lib/data";
import Link from "next/link";

// ISR - Revalidation toutes les 60 secondes
export const revalidate = 60;

export default function HomePage() {
  // Fetch des articles populaires (côté serveur)
  const articles = getPopularArticles(10);

  return (
    <div className="container py-8 mt-10 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Contenu principal - Liste d'articles */}
        <div className="lg:col-span-3">
          {/* Titre de section */}
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Noticias populares
          </h1>

          {/* Liste des articles avec Suspense pour le streaming */}
          <Suspense fallback={<ArticleListSkeleton count={5} />}>
            <div className="space-y-6 stagger-animation">
              {articles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  priority={index < 3} // Les 3 premiers articles ont priorité (LCP)
                />
              ))}
            </div>
          </Suspense>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-8">
            <button
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              disabled
            >
              Anterior
            </button>
            <span className="px-4 py-2 text-sm font-medium text-white bg-[#E35614] rounded-lg">
              1
            </span>
            <Link
              href="/?page=2"
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              2
            </Link>
            <Link
              href="/?page=3"
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              3
            </Link>
            <Link
              href="/?page=2"
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Siguiente
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Catégories */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E35614]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Categorías
            </h2>
            <ul className="space-y-1">
              {categories.map((category, index) => {
                const colors = ['bg-blue-500', 'bg-red-500', 'bg-purple-500', 'bg-amber-500', 'bg-pink-500', 'bg-green-500', 'bg-cyan-500'];
                const dotColor = colors[index % colors.length];
                return (
                  <li key={category.id}>
                    <Link
                      href={`/categoria/${category.slug}`}
                      className="group flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-gray-50 transition-all duration-200"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full ${dotColor} group-hover:scale-125 transition-transform duration-200`}></span>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{category.name}</span>
                      </span>
                      <span className="text-xs text-gray-400 bg-gray-100 group-hover:bg-gray-200 px-2 py-0.5 rounded-full transition-colors">
                        {category.count}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Info box */}
          <div className="bg-gradient-to-br from-[#1a1a2e] to-[#2d2d44] text-white rounded-xl shadow-lg p-5 relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E35614]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#E35614]/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <h3 className="font-semibold mb-3 text-lg relative" style={{ color: '#E35614' }}>¿Qué es Menéame?</h3>
            <p className="text-sm text-gray-300 mb-5 leading-relaxed relative">
              Menéame es un sitio de noticias sociales donde los usuarios
              envían y votan las mejores historias de la web.
            </p>
            <Link
              href="/enviar"
              className="relative inline-flex items-center gap-2 px-4 py-2.5 bg-[#E35614] hover:bg-[#c94a10] rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Enviar historia
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
