import type { SvgComponent } from "astro/types"
import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"

export const SITE = {
  title: "jpbiondo",
  description: "Portfolio de Juan Pablo Biondo, estudiante avanzado de Ingeniería en Sistemas de Información (UTN). Desarrollo full-stack con Java, React y PostgreSQL.",
  locale: "es-AR",
  dir: "ltr",
} as const

export const NAVIGATION = [
  { href: "/projects", label: "Proyectos" },
]

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "https://github.com/jpbiondo", label: "GitHub", icon: GitHub },
  { href: "mailto:juanpablobiondo@gmail.com", label: "Email", icon: Email },
  { href: "/rss.xml", label: "RSS", icon: RSS },
]
