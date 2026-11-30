import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import matter from "gray-matter";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import Seo from "./Seo";
import Page from "./Page";
import ScrollToTop from "./ScrollToTop";
import {
    EssayMeta,
    extractHeadings,
    formatEssayDate,
    headingId,
    loadEssayIndex,
    readingMinutes,
    splitEmoji,
} from "../utils/essay";

const textOf = (node: React.ReactNode): string => {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(textOf).join("");
    if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
    return "";
};

const markdownComponents: Components = {
    h2: ({ children }) => (
        <h2 id={headingId(textOf(children))} className="scroll-mt-24">
            {children}
        </h2>
    ),
    table: ({ children }) => (
        <div className="-mx-1 overflow-x-auto px-1">
            <table>{children}</table>
        </div>
    ),
};

const isValidSlug = (slug?: string) => !!slug && /^[a-z0-9-]+$/.test(slug);

const EssayDetail = () => {
    const { slug } = useParams();
    const [content, setContent] = useState<string>("");
    const [meta, setMeta] = useState<{ title: string; date: string; summary: string } | null>(null);
    const [error, setError] = useState<boolean>(false);
    const [index, setIndex] = useState<EssayMeta[]>([]);

    useEffect(() => {
        const loadEssay = async () => {
            try {
                if (!isValidSlug(slug)) throw new Error("Dosya bulunamadı");

                const res = await fetch(`/content/essays/${slug}.md`);
                if (!res.ok) throw new Error("Dosya bulunamadı");

                const { content, data } = matter(await res.text());
                setContent(content);
                setMeta({
                    title: String(data.title || "").replace(/\s+/g, " ").trim(),
                    date: String(data.date || ""),
                    summary: data.summary || "",
                });
                setError(false);
            } catch (error) {
                console.error("Makale yüklenemedi:", error);
                setError(true);
            }
        };

        setContent("");
        setMeta(null);
        loadEssay();
    }, [slug]);

    useEffect(() => {
        loadEssayIndex((raw) => matter(raw))
            .then(setIndex)
            .catch(() => setIndex([]));
    }, []);

    const headings = useMemo(() => extractHeadings(content), [content]);
    const position = index.findIndex((e) => e.slug === slug);
    const newer = position > 0 ? index[position - 1] : null;
    const older = position >= 0 && position < index.length - 1 ? index[position + 1] : null;
    const title = meta ? splitEmoji(meta.title).text : "";

    return (
        <Page>
            <Seo
                title={title ? `${title} | Muhyettin Özer` : "Yazı | Muhyettin Özer"}
                description={meta?.summary || "Muhyettin Özer'in teknik yazısı."}
                path={isValidSlug(slug) ? `/essay/${slug}` : undefined}
            />
            <div className="container-page pt-10 sm:pt-16">
                <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
                    <div className="min-w-0 max-w-3xl">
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
                                <p className="flex items-center gap-2 text-sm text-zinc-400">
                                    {meta.date && <time>{formatEssayDate(meta.date)}</time>}
                                    {meta.date && <span aria-hidden="true">·</span>}
                                    <span>{readingMinutes(content)} dk okuma</span>
                                </p>
                                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl sm:leading-tight">
                                    {title}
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
                            <article className="prose prose-zinc prose-lg mt-10 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-accent-600 prose-img:rounded-2xl prose-table:text-base">
                                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                                    {content}
                                </ReactMarkdown>
                            </article>
                        )}

                        {(newer || older) && (
                            <nav className="mt-16 grid gap-3 border-t border-zinc-200/80 pt-8 sm:grid-cols-2" aria-label="Diğer yazılar">
                                {older ? (
                                    <Link to={`/essay/${older.slug}`} className="card-hover group p-5">
                                        <span className="flex items-center gap-1.5 text-sm text-zinc-400">
                                            <ArrowLeft size={14} /> Daha eski
                                        </span>
                                        <span className="mt-2 block font-medium leading-snug text-zinc-900 group-hover:text-accent-600">
                                            {splitEmoji(older.title).text}
                                        </span>
                                    </Link>
                                ) : (
                                    <span className="hidden sm:block" />
                                )}
                                {newer && (
                                    <Link to={`/essay/${newer.slug}`} className="card-hover group p-5 sm:text-right">
                                        <span className="flex items-center gap-1.5 text-sm text-zinc-400 sm:justify-end">
                                            Daha yeni <ArrowRight size={14} />
                                        </span>
                                        <span className="mt-2 block font-medium leading-snug text-zinc-900 group-hover:text-accent-600">
                                            {splitEmoji(newer.title).text}
                                        </span>
                                    </Link>
                                )}
                            </nav>
                        )}
                    </div>

                    {headings.length > 2 && (
                        <aside className="hidden lg:block">
                            <nav className="sticky top-24" aria-label="İçindekiler">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                                    Bu yazıda
                                </p>
                                <ul className="space-y-2 border-l border-zinc-200 text-sm">
                                    {headings.map((h) => (
                                        <li key={h.id}>
                                            <a
                                                href={`#${h.id}`}
                                                className="-ml-px block border-l border-transparent pl-4 leading-snug text-zinc-500 transition-colors hover:border-zinc-900 hover:text-zinc-900"
                                            >
                                                {h.text}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </aside>
                    )}
                </div>
            </div>
            <ScrollToTop />
        </Page>
    );
};

export default EssayDetail;
