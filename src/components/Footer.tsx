import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";

const Footer: React.FC = () => (
  <footer className="border-t border-zinc-200/80 bg-white">
    <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link to="/" className="text-sm font-semibold text-zinc-900">
          Muhyettin Özer
        </Link>
        <p className="mt-1 text-sm text-zinc-500">
          Software QA Engineer · © {new Date().getFullYear()}
        </p>
      </div>
      <SocialLinks className="-ml-2 sm:ml-0" />
    </div>
  </footer>
);

export default Footer;
