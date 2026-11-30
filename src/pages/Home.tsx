import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, ArrowUpRight, FolderGit2, NotebookPen, PenLine, UserRound } from "lucide-react";
import Seo from "../components/Seo";
import Page from "../components/Page";
import SocialLinks from "../components/SocialLinks";

const sections = [
  {
    to: "/about",
    title: "Hakkımda",
    description: "6+ yıllık yazılım test deneyimim, çalıştığım yerler ve eğitimim.",
    Icon: UserRound,
  },
  {
    to: "/projects",
    title: "Projeler",
    description: "Web ve API test otomasyonu projeleri ile üzerinde çalıştığım uygulamalar.",
    Icon: FolderGit2,
  },
  {
    to: "/essays",
    title: "Yazılar",
    description: "Teknoloji, ses ve müzik üzerine teknik yazılar.",
    Icon: PenLine,
  },
  {
    to: "/articles",
    title: "Denemeler",
    description: "Hayat, duygular ve varoluş üzerine kısa kişisel denemeler.",
    Icon: NotebookPen,
  },
];

const tools = ["Playwright", "Selenium", "Cypress", "Postman", "Java", "Node.js", "SQL", "Jira"];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const Home = () => {
  return (
    <Page>
      <Seo
        title="Muhyettin Özer | Yazılım Kalite ve Test Otomasyonu"
        description="Muhyettin Özer'in yazılım kalite süreçleri, test otomasyonu projeleri, teknik yazıları ve kişisel denemelerini paylaştığı portfolyo sitesi."
        path="/"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(99,102,241,0.10),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,#000_40%,transparent_100%)]"
        />

        <div className="container-page pt-20 pb-16 sm:pt-32 sm:pb-24">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Software QA Engineer · Test Automation
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.05)}
            className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-zinc-900 sm:text-7xl"
          >
            Muhyettin Özer
          </motion.h1>

          <motion.p
            {...fadeUp(0.1)}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl"
          >
            Yazılım kalite süreçleri, manuel test, API testleri ve web otomasyonu alanlarında
            ürünlerin güvenilir şekilde kullanıcıya ulaşmasına odaklanıyorum.
          </motion.p>

          <motion.p
            {...fadeUp(0.15)}
            className="mt-4 min-h-[1.75rem] font-mono text-sm text-accent-600 sm:text-base"
            aria-hidden="true"
          >
            <span className="text-zinc-400">$ </span>
            <TypeAnimation
              sequence={[
                "Merhaba",
                1000,
                "Yazılım kalite süreçlerini yönetiyorum.",
                2500,
                "Teknik yazılar ve denemeler paylaşıyorum.",
                2500,
                "İlgi alanlarım: Bilim · Kültür · Sanat · Edebiyat",
                2500,
              ]}
              wrapper="span"
              speed={55}
              repeat={Infinity}
            />
          </motion.p>

          <motion.div {...fadeUp(0.2)} className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary">
              Projelerimi gör <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-secondary">
              İletişime geç
            </Link>
            <SocialLinks className="ml-1" withEmail={false} />
          </motion.div>
        </div>
      </section>

      {/* Bölümler */}
      <section className="container-page">
        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map(({ to, title, description, Icon }, i) => (
            <motion.div key={to} {...fadeUp(0.25 + i * 0.05)}>
              <Link to={to} className="card-hover group flex h-full items-start gap-4 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-accent-50 group-hover:text-accent-600">
                  <Icon size={20} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between font-semibold text-zinc-900">
                    {title}
                    <ArrowUpRight
                      size={18}
                      className="text-zinc-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-zinc-500">{description}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Araçlar */}
        <motion.div
          {...fadeUp(0.45)}
          className="mt-16 flex flex-col gap-4 border-t border-zinc-200/80 pt-10 sm:flex-row sm:items-center sm:gap-8"
        >
          <p className="shrink-0 text-sm font-medium text-zinc-500">Sık kullandığım araçlar</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="chip">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </section>
    </Page>
  );
};

export default Home;
