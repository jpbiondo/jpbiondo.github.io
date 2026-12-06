import type { SvgComponent } from "astro/types"
import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"
import Twitter from "@/assets/icons/twitter.svg"

export const SITE = {
  title: "jpbiondo",
  description: "Portfolio de Juan Pablo Biondo, estudiante avanzado de Ingeniería en Sistemas de Información (UTN). Desarrollo full-stack con Java, React y PostgreSQL.",
  locale: "es-AR",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/1200x630.png",
} as const

export const NAVIGATION = [
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/authors", label: "Authors" },
]

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "https://github.com/jpbiondo", label: "GitHub", icon: GitHub },
  { href: "https://twitter.com/caaylow", label: "Twitter", icon: Twitter },
  { href: "mailto:juanpablobiondo@gmail.com", label: "Email", icon: Email },
  { href: "/rss.xml", label: "RSS", icon: RSS },
]
