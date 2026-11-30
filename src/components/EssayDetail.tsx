import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Seo from "./Seo";
import Page from "./Page";
import ScrollToTop from "./ScrollToTop";

const EssayDetail = () => {
    const { slug } = useParams();
    const [content, setContent] = useState<string>("");
    const [meta, setMeta] = useState<{ title: string; date: string; summary: string } | null>(null);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        const loadEssay = async () => {
            try {
                if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
                    throw new Error("Dosya bulunamadı");
                }

                const res = await fetch(`/content/essays/${slug}.md`);

                if (!res.ok) {
                    throw new Error("Dosya bulunamadı");
                }

                const text = await res.text();
                const { content, data } = matter(text);

                setContent(content);
                setMeta({
                    title: data.title,
                    date: data.date,
                    summary: data.summary || "",
                });
                setError(false);
            } catch (error) {
                console.error("Makale yüklenemedi:", error);
                setError(true);
            }
        };

        loadEssay();
    }, [slug]);

    return (
        <Page>
            <Seo
                title={meta?.title ? `${meta.title} | Muhyettin Özer` : "Yazı | Muhyettin Özer"}
                description={meta?.summary || "Muhyettin Özer'in teknik yazısı."}
                path={slug && /^[a-z0-9-]+$/.test(slug) ? `/essay/${slug}` : undefined}
            />
            <div className="container-page pt-10 sm:pt-16">
                <div className="mx-auto max-w-3xl">
                    <Link
                        to="/essays"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-900"
                    >
                        <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
                        Tüm yazılar
                    </Link>

                    {error ? (
                        <div className="card mt-10 p-8 text-center text-zinc-600">
                            Yazı bulunamadı veya yüklenirken bir sorun oluştu.
                        </div>
                    ) : meta ? (
                        <header className="mt-8 border-b border-zinc-200/80 pb-8">
                            {meta.date && (
                                <p className="text-sm text-zinc-400">{String(meta.date).replace(/-/g, ".")}</p>
                            )}
                            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl sm:leading-tight">
                                {meta.title}
                            </h1>
                            {meta.summary && (
                                <p className="mt-5 text-lg leading-relaxed text-zinc-600">{meta.summary}</p>
                            )}
                        </header>
                    ) : (
                        <div className="mt-8 animate-pulse space-y-4">
                            <div className="h-3 w-24 rounded bg-zinc-200" />
                            <div className="h-10 w-3/4 rounded bg-zinc-200" />
                            <div className="h-4 w-full rounded bg-zinc-100" />
                        </div>
                    )}

                    {content && (
                        <article className="prose prose-zinc prose-lg mt-10 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-accent-600 prose-img:rounded-2xl">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                        </article>
                    )}
                </div>
            </div>
            <ScrollToTop />
        </Page>
    );
};

export default EssayDetail;
