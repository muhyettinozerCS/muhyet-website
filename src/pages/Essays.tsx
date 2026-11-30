import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import matter from "gray-matter";
import Seo from "../components/Seo";
import Page, { PageHeader } from "../components/Page";
import { EssayMeta, formatEssayDate, loadEssayIndex, splitEmoji } from "../utils/essay";

const Essays = () => {
    const [essays, setEssays] = useState<EssayMeta[] | null>(null);

    useEffect(() => {
        loadEssayIndex((raw) => matter(raw))
            .then(setEssays)
            .catch((error) => {
                console.error("Yazılar yüklenemedi:", error);
                setEssays([]);
            });
    }, []);

    return (
        <Page>
            <Seo title="Yazılarım | Muhyettin Özer" description="Teknik yazılar." path="/essays" />

            <PageHeader
                eyebrow="Yazılar"
                title="Teknik yazılar"
                description="Teknoloji, ses ve müzik üzerine araştırıp derlediğim yazılar."
            />

            <section className="container-page">
                <div className="max-w-3xl divide-y divide-zinc-200/80 border-y border-zinc-200/80">
                    {essays === null &&
                        [0, 1, 2].map((i) => (
                            <div key={i} className="animate-pulse py-8">
                                <div className="h-3 w-24 rounded bg-zinc-200" />
                                <div className="mt-4 h-5 w-2/3 rounded bg-zinc-200" />
                                <div className="mt-3 h-4 w-full rounded bg-zinc-100" />
                            </div>
                        ))}

                    {essays?.map((essay) => {
                        const { text } = splitEmoji(essay.title);
                        return (
                            <Link
                                key={essay.slug}
                                to={`/essay/${essay.slug}`}
                                className="group -mx-4 block rounded-2xl px-4 py-8 transition-colors hover:bg-white"
                            >
                                <p className="flex items-center gap-2 text-sm text-zinc-400">
                                    {essay.date && <time>{formatEssayDate(essay.date)}</time>}
                                    {essay.date && <span aria-hidden="true">·</span>}
                                    <span>{essay.minutes} dk okuma</span>
                                </p>
                                <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 group-hover:text-accent-600 sm:text-2xl">
                                    {text}
                                </h2>
                                {essay.summary && (
                                    <p className="mt-3 leading-relaxed text-zinc-600">{essay.summary}</p>
                                )}
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900">
                                    Okumaya devam et
                                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        );
                    })}

                    {essays?.length === 0 && (
                        <p className="py-8 text-zinc-500">Yazılar şu anda yüklenemedi.</p>
                    )}
                </div>
            </section>
        </Page>
    );
};

export default Essays;
