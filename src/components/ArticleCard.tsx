import React from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { slugify } from "../utils/slugify";

type ArticleCardProps = {
    title: string;
    category?: string;
    image: string;
    width: number;
    height: number;
    content: string;
};

const ArticleCard: React.FC<ArticleCardProps> = ({ title, category, image, width, height, content }) => {
    return (
        <motion.section
            id={`article-${slugify(title)}`}
            className="card scroll-mt-24 overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div className="relative bg-zinc-100 md:min-h-full">
                    <img
                        src={image}
                        alt={title}
                        width={width}
                        height={height}
                        loading="lazy"
                        decoding="async"
                        className="h-64 w-full object-cover sm:h-80 md:absolute md:inset-0 md:h-full"
                    />
                </div>

                <div className="p-6 sm:p-10">
                    {category && <p className="eyebrow">{category}</p>}
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">{title}</h3>
                    <div className="prose prose-zinc mt-6 max-w-none leading-relaxed">
                        <ReactMarkdown>{content}</ReactMarkdown>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default ArticleCard;
