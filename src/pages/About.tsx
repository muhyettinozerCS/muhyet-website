import React from "react";
import { Download, GraduationCap, Briefcase, Wrench, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Seo from "../components/Seo";
import Page, { PageHeader } from "../components/Page";
import { EMAIL } from "../components/SocialLinks";

const companies = ["Prepp", "Funly Education", "Readki", "Solvoyo", "Innova"];
const tools = ["Java", "Selenium", "SQL", "PL/SQL", "Postman", "Git", "Jira"];
const education = [
  { school: "Ankara Üniversitesi", degree: "Bilgisayar Mühendisliği · Lisans" },
  { school: "Atatürk Üniversitesi", degree: "Bilgisayar Mühendisliği · Yüksek Lisans" },
  { school: "Atatürk Üniversitesi", degree: "Yazılım Mühendisliği · Yüksek Lisans" },
];
const interests = ["Okçuluk", "Doğa yürüyüşü", "Kamp", "Satranç", "Roman", "Podcast"];

const SideCard: React.FC<{ title: string; Icon: React.ElementType; children: React.ReactNode }> = ({
  title,
  Icon,
  children,
}) => (
  <div className="card p-6">
    <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-zinc-900">
      <Icon size={16} className="text-zinc-400" />
      {title}
    </h2>
    {children}
  </div>
);

const About = () => {
  return (
    <Page>
      <Seo
        title="Hakkımda | Muhyettin Özer"
        description="Yazılım test ve kalite süreçleri, eğitim geçmişi ve ilgi alanları."
        path="/about"
      />

      <PageHeader
        eyebrow="Hakkımda"
        title="Ürünlerin kullanıcıya güvenle ulaşması için test ediyorum."
        description="5 yılı aşkın süredir çeşitli teknoloji firmalarında yazılım test ve kalite süreçlerinde aktif olarak görev alıyorum."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/MuhyettinOzer.pdf" download className="btn-primary">
            <Download size={16} /> CV’yi indir
          </a>
          <a
            href="https://linkedin.com/in/muhyettinozer"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a
            href="https://github.com/muhyettinozerCS"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GithubIcon size={16} /> GitHub
          </a>
        </div>
      </PageHeader>

      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
        <article className="prose prose-zinc prose-lg max-w-none prose-a:text-accent-600 prose-a:no-underline hover:prose-a:underline">
          <p>
            <strong>Merhaba, ben Muhyettin Özer.</strong> Çalışmalarım; test planlaması, senaryo
            geliştirme, manuel ve otomasyon test, hata yönetimi ve süreç dökümantasyonu gibi alanları
            kapsamaktadır. Teknik bilgimi yazılım geliştirme süreçleriyle bütünleştirerek, ürünlerin
            yüksek kaliteyle son kullanıcıya ulaşmasını sağlamayı amaçlıyorum.
          </p>
          <p>
            Prepp, Funly Education, Readki, Solvoyo ve Innova gibi şirketlerde test liderliği ve
            analistliği pozisyonlarında görev aldım. Yazılım test süreçlerinde Java, Selenium, SQL,
            Postman, Git, Jira, PL/SQL gibi araçları yoğun olarak kullandım.
          </p>
          <p>
            Projelerim arasında <strong>Smart Lift</strong>, <strong>Emergency Recovery Mode</strong>,{" "}
            <strong>Beymen Web Automation</strong>, <strong>Trello API Automation</strong> ve{" "}
            <strong>Prepp Data Automation</strong> gibi işler bulunuyor. GitHub üzerinden bu projelere
            ulaşabilirsiniz.
          </p>
          <p>
            İlgi alanlarım arasında okçuluk, doğa yürüyüşleri, kampçılık, satranç, roman okumak ve
            podcast dinlemek yer alıyor. Aynı zamanda yazdığım teknik yazıları ve denemeleri paylaşmayı
            seviyorum.
          </p>
          <p>
            Daha fazlası için benimle iletişime geçebilir veya LinkedIn profilime göz atabilirsiniz:{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </article>

        <aside className="space-y-4">
          <SideCard title="Deneyim" Icon={Briefcase}>
            <div className="flex flex-wrap gap-2">
              {companies.map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
          </SideCard>

          <SideCard title="Eğitim" Icon={GraduationCap}>
            <ul className="space-y-3">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="text-sm font-medium text-zinc-900">{e.school}</p>
                  <p className="text-sm text-zinc-500">{e.degree}</p>
                </li>
              ))}
            </ul>
          </SideCard>

          <SideCard title="Araçlar" Icon={Wrench}>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </SideCard>

          <SideCard title="İlgi alanları" Icon={Heart}>
            <div className="flex flex-wrap gap-2">
              {interests.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </SideCard>
        </aside>
      </div>
    </Page>
  );
};

export default About;
