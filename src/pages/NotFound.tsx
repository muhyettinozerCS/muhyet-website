import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "../components/Seo";
import Page from "../components/Page";

const NotFound = () => {
  return (
    <Page className="grid place-items-center">
      <Seo
        title="Sayfa bulunamadı | Muhyettin Özer"
        description="Aradığınız sayfa mevcut değil."
        noindex
      />
      <div className="container-page py-24 text-center">
        <p className="font-mono text-sm font-medium text-accent-600">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          Sayfa bulunamadı
        </h1>
        <p className="mx-auto mt-4 max-w-md text-zinc-600">
          Aradığınız sayfa mevcut değil ya da taşınmış olabilir.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft size={16} /> Anasayfaya dön
        </Link>
      </div>
    </Page>
  );
};

export default NotFound;
