import React from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "../components/BrandIcons";
import Seo from "../components/Seo";
import Page, { PageHeader } from "../components/Page";

type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
};

const projects: Project[] = [
  {
    title: "Beymen Web Automation",
    description: "Beymen sitesi üzerinde otomasyon testleri.",
    tags: ["Web", "Selenium", "Java"],
    link: "https://github.com/muhyettinozerCS/ApiAutomation/tree/main/BeymenWebAutomation",
  },
  {
    title: "Trello API Automation",
    description: "Trello API için otomasyon test projesi.",
    tags: ["API", "Java"],
    link: "https://github.com/muhyettinozerCS/ApiAutomation/tree/main/TrelloApiAutomation",
  },
  {
    title: "Prepp Data Automation",
    description: "Prepp platformu veri test otomasyonu.",
    tags: ["Veri", "Otomasyon"],
    link: "https://github.com/muhyettinozerCS/Prepp",
  },
  {
    title: "Emergency Recovery Mode",
    description: "Asansörler için acil durum kurtarma sistemi.",
    tags: ["Asansör"],
    link: "https://github.com/muhyettinozer/-Emergency-Recovery-Mode",
  },
  {
    title: "Smart Lift",
    description: "Akıllı asansör sistemi projesi.",
    tags: ["Asansör"],
    link: "https://github.com/muhyettinozer/Smart-Lift",
  },
];

const inProgressProjects: Project[] = [
  {
    title: "TestMind",
    description:
      "Temel Kullanıcı Akışları (Core User Flows), Kritik Fonksiyon Testler (Critical Functionality Tests) projeye uygun test çıkarma",
    tags: ["AI", "QA"],
  },
  {
    title: "AI ile Ajanda",
    description: "İş planı takibi ve plan verim artırma uygulaması",
    tags: ["AI", "Verimlilik"],
  },
  {
    title: "Karima",
    description: "Farklı dillerdeki atasözleri ve deyimlerin anlamlarını keşfedebileceğiniz zengin bir sözlük.",
    tags: ["Sözlük"],
  },
  {
    title: "Quality Assurance",
    description:
      "QA alanında eğitim, topluluk, e-ticaret ve Türkçe içeriklere özel sayfalar sunan kapsamlı bir platform.",
    tags: ["Platform", "QA"],
    link: "https://www.qualityassurance.academy/",
  },
];

const ProjectCard: React.FC<{ project: Project; upcoming?: boolean }> = ({ project, upcoming }) => {
  const isGithub = project.link?.includes("github.com");
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-accent-50 group-hover:text-accent-600">
          {isGithub ? <GithubIcon size={18} /> : <span className="text-sm font-semibold">{project.title[0]}</span>}
        </span>
        {upcoming ? (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
            {project.link ? "Yayında" : "Yakında"}
          </span>
        ) : null}
        {project.link && (
          <ArrowUpRight
            size={18}
            className="text-zinc-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900"
          />
        )}
      </div>
      <h3 className="mt-5 font-semibold text-zinc-900">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  const className = `group flex h-full flex-col p-6 ${project.link ? "card-hover" : "card"}`;

  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
};

const Projects = () => {
  return (
    <Page>
      <Seo
        title="Projelerim | Muhyettin Özer"
        description="Test otomasyonu projeleri ve üzerinde çalışılan uygulamalar."
        path="/projects"
      />

      <PageHeader
        eyebrow="Projeler"
        title="Test otomasyonu ve yan projeler"
        description="Web ve API test otomasyonu çalışmalarım, mühendislik projelerim ve şu an geliştirdiğim uygulamalar."
      />

      <section className="container-page">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="container-page mt-20">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-zinc-200/80 pb-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Geliştirmekte olduklarım</h2>
          <span className="text-sm text-zinc-500">{inProgressProjects.length} proje</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {inProgressProjects.map((project) => (
            <ProjectCard key={project.title} project={project} upcoming />
          ))}
        </div>
      </section>
    </Page>
  );
};

export default Projects;
