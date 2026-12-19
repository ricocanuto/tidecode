// Dados centrais da marca. Altere aqui e o site, o SEO e o schema.org acompanham.
export const siteConfig = {
  name: "TideCode",
  tagline: "Tech Solutions",
  title: "TideCode | Desenvolvimento Web, Sistemas e Agentes de IA",
  description:
    "Sites, sistemas web e agentes de IA que transformam sua presença digital em oportunidades reais. TideCode, empresa de software em Florianópolis, SC.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidecode.com.br").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "ricardomoraescanuto@gmail.com",
  phone: "5548988308494",
  phoneDisplay: "+55 (48) 98830-8494",
  phoneSchema: "+55-48-98830-8494",
  founder: "Ricardo M. Canuto",
  city: "Florianópolis",
  region: "SC",
  country: "BR",
  portfolioUrl: "https://ricardo-canuto-portfolio.netlify.app/",
  // Cole aqui o link de compartilhamento do Perfil da Empresa no Google (ex.: https://g.page/r/... ou https://maps.app.goo.gl/...).
  googleBusinessUrl:
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL ??
    "https://www.google.com/maps/search/?api=1&query=TideCode+Florian%C3%B3polis+SC",
  colors: {
    blue: "#2152E0",
    cyan: "#1EC8D8",
    green: "#2FD39A",
    navy: "#0F1A2E",
    page: "#070B14",
  },
} as const;
