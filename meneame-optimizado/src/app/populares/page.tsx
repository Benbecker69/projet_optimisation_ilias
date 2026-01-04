import { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getPopularArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Noticias populares",
  description: "Las noticias más votadas por la comunidad de Menéame",
};

export const revalidate = 60;

export default function PopularesPage() {
  const articles = getPopularArticles();

  return (
    <div className="container py-8 mt-10 mb-8">
      <div className="max-w-4xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Noticias populares
        </h1>
        <p className="text-gray-600 mb-8">
          Las noticias más votadas por la comunidad de Menéame.
        </p>

        <div className="space-y-6">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              priority={index < 3}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
