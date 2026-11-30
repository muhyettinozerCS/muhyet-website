import React from "react";
import { motion } from "framer-motion";

type PageProps = {
  children: React.ReactNode;
  className?: string;
};

/** Her sayfayı saran, hafif giriş animasyonlu kapsayıcı. */
export const Page: React.FC<PageProps> = ({ children, className = "" }) => (
  <motion.main
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className={`min-h-[calc(100vh-4rem)] pb-24 ${className}`}
  >
    {children}
  </motion.main>
);

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
};

export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, description, children }) => (
  <header className="container-page pt-16 pb-10 sm:pt-24 sm:pb-14">
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">{title}</h1>
    {description && (
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">{description}</p>
    )}
    {children}
  </header>
);

export default Page;
