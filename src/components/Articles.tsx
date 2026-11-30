import React, { useEffect, useMemo, useState } from "react";
import ScrollToTop from "../components/ScrollToTop";
import ArticleCard from "../components/ArticleCard";
import { loadArticle } from "../lib/loadMarkdown";
import { slugify } from "../utils/slugify";
import Seo from "./Seo";
import Page, { PageHeader } from "./Page";

type Article = {
  title: string;
  image: string;
  thumb: string;
  width: number;
  height: number;
  thumbWidth: number;
  thumbHeight: number;
  category: string;
};

const articleImage = (
  base: string,
  width: number,
  height: number,
  thumbWidth: number,
  thumbHeight: number
) => ({
  image: `/images/articles/${base}.webp`,
  thumb: `/images/articles/thumbs/${base}.webp`,
  width,
  height,
  thumbWidth,
  thumbHeight,
});

const articles: Article[] = [
  { title: "Anlamak", ...articleImage("anlamak", 1024, 1024, 200, 200), category: "Kişisel Gelişim" },
  { title: "Bataklık", ...articleImage("bataklik", 800, 1200, 133, 200), category: "Kişisel Gelişim" },
  { title: "Budak", ...articleImage("budak", 1024, 1024, 200, 200), category: "Estetik" },
  { title: "Duygu Karmaşası", ...articleImage("duygukar", 1024, 1024, 200, 200), category: "Duygular" },
  { title: "Eşsiz Ahenk", ...articleImage("essizahenk", 1200, 800, 200, 133), category: "Estetik" },
  { title: "İki Düşünce", ...articleImage("ikidusunce", 1024, 1024, 200, 200), category: "Varoluş" },
  { title: "Gidenin de Kalanın da Gönlü Hoş", ...articleImage("gidenkalangonul", 1024, 1024, 200, 200), category: "İlişkiler" },
  { title: "Güzel Son", ...articleImage("guzelson", 800, 1200, 133, 200), category: "Hayat" },
  { title: "Hayattaki Küçük Adımlar", ...articleImage("kucukadimlar", 1024, 1024, 200, 200), category: "Hayat" },
  { title: "Küçük Etki", ...articleImage("kucuketki", 1024, 1024, 200, 200), category: "Kişisel Gelişim" },
  { title: "Nuh'un Gemisi", ...articleImage("nuhungemisi", 1024, 1024, 200, 200), category: "Hayat" },
  { title: "Önceliklerimiz Olmalı", ...articleImage("oncelik", 1024, 1024, 200, 200), category: "Kişisel Gelişim" },
  { title: "Sıkılmaktan Kurtul", ...articleImage("sikilmak", 1200, 800, 200, 133), category: "Kişisel Gelişim" },
  { title: "Son Dönemeç", ...articleImage("sondonemec", 1024, 1024, 200, 200), category: "Hayat" },
  { title: "Süt Tadında", ...articleImage("suttadinda", 1024, 1024, 200, 200), category: "Varoluş" },
  { title: "Şifa Zıtlıktadır", ...articleImage("sifa", 1024, 1024, 200, 200), category: "Varoluş" },
  { title: "Unutmuşum", ...articleImage("unutmusum", 1024, 1024, 200, 200), category: "Duygular" },
  { title: "Ün", ...articleImage("un", 1024, 1024, 200, 200), category: "İlişkiler" },
  { title: "Yanlış", ...articleImage("yanlis", 1024, 1024, 200, 200), category: "Duygular" },
  { title: "Yara İzi", ...articleImage("yaraizi", 1024, 1024, 200, 200), category: "Duygular" },
  { title: "Yargılamak", ...articleImage("yargilamak", 1024, 1024, 200, 200), category: "Varoluş" },
  { title: "Zaman", ...articleImage("zaman", 1024, 1024, 200, 200), category: "Duygular" },
];

const categories = Array.from(new Set(articles.map((a) => a.category)));

/** Markdown içeriğinden kısa, düz metin bir önizleme üretir. */
const toPreview = (md: string, length = 110) => {
  const plain = md.replace(/[#>*_`[\]()-]/g, "").replace(/\s+/g, " ").trim();
  return plain.length > length ? `${plain.slice(0, length).trimEnd()}…` : plain;
};

const Articles = () => {
  const [articleContents, setArticleContents] = useState<{ [title: string]: string }>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const loadContents = async () => {
      const entries = await Promise.all(
        articles.map(async (article) => {
          try {
            return [article.title, await loadArticle(article.title)] as const;
          } catch (error) {
            console.error(`"${article.title}" yüklenemedi.`, error);
            return [article.title, "Yazı bulunamadı."] as const;
          }
        })
      );
      setArticleContents(Object.fromEntries(entries));
    };
    loadContents();
  }, []);

  const filtered = useMemo(
    () => (selectedCategory ? articles.filter((a) => a.category === selectedCategory) : articles),
    [selectedCategory]
  );

  const pill = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "bg-zinc-900 text-white"
        : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
    }`;

  return (
    <Page>
      <Seo
        title="Denemelerim | Muhyettin Özer"
        description="Kişisel gelişim, hayat, duygular ve varoluş üzerine denemeler."
        path="/articles"
      />

      <PageHeader
        eyebrow="Denemeler"
        title="Kısa denemeler"
        description="Kişisel gelişim, hayat, duygular ve varoluş üzerine kaleme aldığım kısa yazılar."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <button onClick={() => setSelectedCategory(null)} className={pill(selectedCategory === null)}>
            Tümü <span className="ml-1 opacity-50">{articles.length}</span>
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={pill(selectedCategory === category)}
            >
              {category}
            </button>
          ))}
        </div>
      </PageHeader>

      {/* Kart ızgarası */}
      <section className="container-page">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((article) => (
            <a
              key={article.title}
              href={`#article-${slugify(article.title)}`}
              className="card-hover group flex flex-col overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-zinc-100">
                <img
                  src={article.thumb}
                  alt=""
                  width={article.thumbWidth}
                  height={article.thumbHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium text-zinc-400">{article.category}</p>
                <h2 className="mt-1 font-semibold leading-snug text-zinc-900 group-hover:text-accent-600">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 line-clamp-2">
                  {articleContents[article.title] ? toPreview(articleContents[article.title]) : " "}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Tam metinler */}
      <section className="container-page mt-24">
        <div className="mb-10 border-b border-zinc-200/80 pb-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Tüm denemeler</h2>
        </div>
        <div className="space-y-6">
          {filtered.map((article) => (
            <ArticleCard
              key={article.title}
              title={article.title}
              category={article.category}
              image={article.image}
              width={article.width}
              height={article.height}
              content={articleContents[article.title] || "Yükleniyor..."}
            />
          ))}
        </div>
      </section>

      <ScrollToTop />
    </Page>
  );
};

export default Articles;
