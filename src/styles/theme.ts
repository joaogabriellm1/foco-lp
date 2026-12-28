export const colors = {
  // Primárias (100 = mais claro → 400 = mais escuro)
  primary100: "#5AA1CB",
  primary200: "#3589BB",
  primary300: "#1377B3", // principal
  primary400: "#023553", // mais escuro

  // Neutras / escuras
  gray600: "#0A0A0A",
  gray500: "#1A1A1A",
  gray400: "#404040",
  gray300: "#727272",
  gray200: "#EBEBEB",
  gray100: "#FAFAFA",

  // Secundárias / vermelho
  secondary500: "#460000",
  secondary400: "#700000",
  secondary300: "#950303", // principal
  secondary200: "#B41818", // CTA primário
  secondary100: "#FFF1EC",

  // Utilitário: fundo azul claro para seções/badges
  primaryBg: "#E5F1F9",

  // Accent: azul vivo para bordas e ícones de destaque (FAQ, Courses)
  accentBlue: "#2BB0FF",

  // Aliases semânticos
  white: "#FFFFFF",
  textDark: "#1A1A1A",
  textMuted: "#727272",
  lightBg: "#FAFAFA",
} as const;

export const site = {
  name: "FOCO Capacitação",
  tagline: "Capacitação prática para quem precisa executar com segurança",
  description:
    "A FOCO oferece cursos presenciais de curta duração em Rio Verde, com certificado reconhecido pelo MEC, voltados a estudantes e profissionais da área da saúde.",
  whatsapp: "https://wa.me/556484251186",
  whatsappBase: "https://wa.me/556484251186?text=",
  whatsappMatricula: `https://wa.me/556484251186?text=${encodeURIComponent("Olá! Quero garantir minha vaga e saber como fazer a matrícula nos cursos.")}`,
} as const;

export const anim = {
  spring: "cubic-bezier(0.16, 1, 0.3, 1)",
  duration: 750,
} as const;
