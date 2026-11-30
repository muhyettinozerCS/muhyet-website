import React from "react";
import { Download, GraduationCap, Wrench, Heart, Languages } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Seo from "../components/Seo";
import Page, { PageHeader } from "../components/Page";
import { EMAIL } from "../components/SocialLinks";

type Role = {
  title: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
};

const experience: Role[] = [
  {
    title: "Test Engineer / Project Manager / Scrum Master",
    company: "Green Holding",
    place: "İstanbul",
    period: "Nis 2026 – Günümüz",
    current: true,
    points: [
      "ERP ve CRM uygulamalarının test ve proje teslim süreçlerini yönetiyorum; sprint planlama, daily ve retrospektif toplantılarını kolaylaştırıyorum.",
      "Playwright ve Page Object Model ile web test otomasyonu altyapısını ve test senaryolarını sıfırdan kurdum.",
      "Proje ve test takibini kolaylaştırmak için Jira API ile entegre çalışan Node.js arayüzleri geliştirdim.",
    ],
  },
  {
    title: "Lead Mobile Developer & UI Designer",
    company: "MSuperAudit / Hammurbey Denetim",
    place: "Uzaktan",
    period: "Nis 2025 – Nis 2026",
    points: [
      "React Native, Expo, Firebase ve Supabase Auth ile rol bazlı erişim, dinamik formlar, gerçek zamanlı senkronizasyon ve PDF/e-posta raporlaması sunan çok şubeli denetim uygulamaları geliştirdim.",
      "Şube denetimleri için kontrol listesi, fotoğraf yükleme, not ve otomatik e-posta gönderimi içeren mobil arayüz ve rapor akışlarını tasarladım.",
    ],
  },
  {
    title: "QA Lead",
    company: "Prepp / Funly Games / Readki",
    place: "Uzaktan",
    period: "Tem 2023 – Nis 2026",
    points: [
      "Eş zamanlı yürüyen birden fazla üründe QA ekiplerini yönettim; test stratejisini belirledim ve sürüm hazırlık değerlendirmelerini koordine ettim.",
      "Manuel, fonksiyonel, veri ve mobil uygulama testlerini planlayıp yürüttüm; Jira, Confluence ve Trello ile test senaryolarını ve hataları takip ettim.",
    ],
  },
  {
    title: "QA Analyst",
    company: "Solvoyo",
    place: "İstanbul",
    period: "May 2022 – Tem 2023",
    points: [
      "Algida, A101, Gillette, Penti ve P&G gibi markalara hizmet veren talep planlama projelerinde web, veritabanı ve fonksiyonel testler yaptım.",
    ],
  },
  {
    title: "Test Specialist / Assistant Test Specialist",
    company: "İnnova Bilişim Çözümleri",
    place: "Ankara",
    period: "Oca 2020 – May 2022",
    points: [
      "Kurumsal telekom sistemleri (TMS, TMS Inventory, FEYS) üzerinde entegrasyon, API, veri doğrulama ve masaüstü/web uygulama testleri gerçekleştirdim.",
      "INT, BAU, UAT, PROD ve merge ortamlarında fonksiyonel, fonksiyonel olmayan ve güvenlik testlerinde yer aldım.",
    ],
  },
];

const toolGroups = [
  { label: "Test otomasyonu", items: ["Playwright", "Selenium", "Cypress", "POM", "CI/CD"] },
  { label: "API & entegrasyon", items: ["Postman", "SoapUI", "REST", "Jira API"] },
  { label: "Dil & veritabanı", items: ["Java", "Python", "C#", "Node.js", "SQL", "Oracle", "PL/SQL"] },
  { label: "Yönetim", items: ["Jira", "AIO", "Confluence", "Trello", "Scrum"] },
  { label: "Uygulama geliştirme", items: ["React Native", "Expo", "Firebase", "Supabase"] },
];

const education = [
  { school: "Atatürk Üniversitesi", degree: "Yazılım Mühendisliği · Yüksek Lisans", year: "Devam ediyor" },
  { school: "Ankara Üniversitesi", degree: "Bilgisayar Mühendisliği · Lisans", year: "2019" },
  { school: "Wissen Akademie", degree: "Siber Güvenlik Eğitimi", year: "2019" },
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
        description="6+ yıllık yazılım test deneyimi, test otomasyonu, QA liderliği, iş deneyimi ve eğitim geçmişi."
        path="/about"
      />

      <PageHeader
        eyebrow="Hakkımda"
        title="Ürünlerin kullanıcıya güvenle ulaşması için test ediyorum."
        description="Kurumsal, web ve mobil uygulamalarda 6 yılı aşkın yazılım test deneyimine sahip bir bilgisayar mühendisiyim. Test danışmanı, QA lideri ve test mühendisi olarak çalışıyorum."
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
        <div className="min-w-0">
          <article className="prose prose-zinc prose-lg max-w-none prose-a:text-accent-600 prose-a:no-underline hover:prose-a:underline">
            <p>
              <strong>Merhaba, ben Muhyettin Özer.</strong> Test otomasyonu (Playwright, Selenium,
              Cypress), QA ekip liderliği ve büyük ölçekli yazılım projelerinde uçtan uca test yönetimi
              alanlarında çalışıyorum. Şu anda Green Holding’de test, proje yönetimi ve Scrum
              süreçlerinden sorumluyum.
            </p>
            <p>
              Uygulamalı otomasyon mühendisliğini; stratejik test planlaması, hata yönetimi ve ekipler
              arası koordinasyonla birleştiriyorum. Daha önce İnnova Bilişim’de kurumsal telekom
              sistemleri için entegrasyon testi, veri doğrulama ve UAT süreçlerinde yer aldım.
            </p>
            <p>
              İlgi alanlarım arasında okçuluk, doğa yürüyüşleri, kampçılık, satranç, roman okumak ve
              podcast dinlemek yer alıyor. Aynı zamanda yazdığım teknik yazıları ve denemeleri
              paylaşmayı seviyorum. Benimle <a href={`mailto:${EMAIL}`}>{EMAIL}</a> adresinden iletişime
              geçebilirsiniz.
            </p>
          </article>

          <section className="mt-16">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-zinc-900">Deneyim</h2>
            <ol className="relative space-y-10 border-l border-zinc-200 pl-6 sm:pl-8">
              {experience.map((role) => (
                <li key={role.company + role.title} className="relative">
                  <span
                    className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ring-4 ring-zinc-50 sm:-left-[39px] ${
                      role.current ? "bg-accent-600" : "bg-zinc-300"
                    }`}
                  />
                  <p className="text-sm text-zinc-500">
                    {role.period}
                    {role.current && (
                      <span className="ml-2 rounded-full bg-accent-50 px-2 py-0.5 text-xs font-medium text-accent-700">
                        Şu an
                      </span>
                    )}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-zinc-900">{role.title}</h3>
                  <p className="text-sm font-medium text-zinc-600">
                    {role.company} <span className="font-normal text-zinc-400">· {role.place}</span>
                  </p>
                  <ul className="mt-3 space-y-2">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-zinc-600">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <SideCard title="Eğitim" Icon={GraduationCap}>
            <ul className="space-y-3">
              {education.map((e) => (
                <li key={e.degree} className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-sm font-medium text-zinc-900">{e.school}</span>
                    <span className="block text-sm text-zinc-500">{e.degree}</span>
                  </span>
                  <span className="shrink-0 text-right text-sm text-zinc-400">{e.year}</span>
                </li>
              ))}
            </ul>
          </SideCard>

          <SideCard title="Araçlar ve teknolojiler" Icon={Wrench}>
            <div className="space-y-4">
              {toolGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-medium text-zinc-400">{group.label}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SideCard>

          <SideCard title="Diller" Icon={Languages}>
            <ul className="space-y-1.5 text-sm">
              <li className="flex justify-between">
                <span className="font-medium text-zinc-900">Türkçe</span>
                <span className="text-zinc-500">Ana dil</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium text-zinc-900">İngilizce</span>
                <span className="text-zinc-500">Orta seviye</span>
              </li>
            </ul>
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
