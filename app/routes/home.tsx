import type { Route } from "./+types/home";
import { pageMeta } from "../seo";
import { Welcome } from "../welcome/welcome";

const description =
  "Bizarre Adventures D6 (BAD6) is a JoJo's Bizarre Adventure tabletop RPG. Build Stand users and run a JoJo campaign with D6s, in the spirit of D&D.";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "BAD6 | JoJo's Bizarre Adventure Tabletop RPG",
    description,
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Bizarre Adventures D6",
      alternateName: ["BAD6", "Bizarre Adventure D6"],
      url: "https://bad6.onrender.com/",
      description,
    },
  });
}

export default function Home() {
  return <Welcome />;
}
