import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import Seo from "../components/Seo";
import Page, { PageHeader } from "../components/Page";
import { EMAIL, socials } from "../components/SocialLinks";

const Contact = () => {
  const [state, handleSubmit] = useForm("mgvargoj"); // Formspree form ID

  return (
    <Page>
      <Seo title="İletişim | Muhyettin Özer" description="İletişim formu." path="/contact" />

      <PageHeader
        eyebrow="İletişim"
        title="Birlikte çalışalım ya da sadece merhaba deyin."
        description="Test süreçleri, otomasyon ya da yazılarım hakkında aklınıza takılan her şey için mesaj bırakabilirsiniz."
      />

      <div className="container-page grid gap-10 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
        <div className="space-y-3">
          <a href={`mailto:${EMAIL}`} className="card-hover group flex items-center gap-4 p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-100 text-zinc-700 group-hover:bg-accent-50 group-hover:text-accent-600">
              <Mail size={18} />
            </span>
            <span>
              <span className="block text-sm text-zinc-500">E-posta</span>
              <span className="block font-medium text-zinc-900">{EMAIL}</span>
            </span>
          </a>
          <div className="grid grid-cols-2 gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover flex items-center gap-3 p-4 text-sm font-medium text-zinc-700 hover:text-zinc-900"
              >
                <Icon size={18} className="text-zinc-500" />
                {label}
              </a>
            ))}
          </div>
        </div>

        {state.succeeded ? (
          <div className="card flex flex-col items-center p-10 text-center">
            <CheckCircle2 size={40} className="text-emerald-500" />
            <p className="mt-4 text-xl font-semibold text-zinc-900">Mesajınız iletildi!</p>
            <p className="mt-2 text-zinc-500">En kısa sürede size dönüş sağlanacaktır. Obrigado 🙏</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-zinc-700">
                Adınız
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Adınız Soyadınız"
                maxLength={100}
                autoComplete="name"
                className="field"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-700">
                E-posta
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="ornek@eposta.com"
                maxLength={254}
                autoComplete="email"
                className="field"
                required
              />
              <ValidationError
                prefix="E-posta"
                field="email"
                errors={state.errors}
                className="mt-1.5 text-sm text-red-600"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-zinc-700">
                Mesajınız
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Merhaba..."
                rows={6}
                maxLength={5000}
                className="field resize-y"
                required
              />
              <ValidationError
                prefix="Mesaj"
                field="message"
                errors={state.errors}
                className="mt-1.5 text-sm text-red-600"
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={state.submitting}
            >
              {state.submitting ? "Gönderiliyor..." : (
                <>
                  Gönder <Send size={15} />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </Page>
  );
};

export default Contact;
