// MEUS PROJETOS CRIADOS
import NotchedProjectCard from "@/components/ui/notched-project-card";
import AnimateOnScroll from "./AnimateOnScroll";

interface Projeto {
  titulo: string;
  descricao: string;
  videoSrc?: string;
  imagemSrc?: string;
  posterSrc?: string;
  link: string;
  badge: string;
  tags: string[];
}

const projetos: Projeto[] = [
  {
    titulo: "Verificador de Links com Análise de Segurança",
    descricao: "Aplicação para análise de URLs e identificação de possíveis ameaças, como phishing e sites maliciosos. Desenvolvida com Python, FastAPI, Next.js, Tailwind CSS e Google Safe Browsing API.",
    imagemSrc: "/images/verificar_links.png",
    link: "https://verificar-links.vercel.app/",
    badge: "Segurança Web",
    tags: ["Python", "FastAPI", "Next.js", "Safe Browsing"],
  },
  {
    titulo: "CODE_PH — Sites de Serviços com Assistente Virtual",
    descricao: "Site de serviços com assistente virtual integrado para atendimento automatizado, apresentação de serviços e suporte ao cliente.",
    imagemSrc: "/images/Code_ph_assistencia.jpg",
    link: "https://asssistenciaph.vercel.app/",
    badge: "Site de serviços",
    tags: ["Next.js", "Assistente virtual", "Atendimento"],
  },
  {
    titulo: "Cardápio Online — Hamburgueria",
    descricao: "Cardápio online para hamburgueria com produtos organizados por categoria e uma experiência prática de navegação para o cliente.",
    imagemSrc: "/images/cardapio-hamburgueria.jpg",
    link: "https://cardapiooo-seven.vercel.app/",
    badge: "Cardápio digital",
    tags: ["Web", "Cardápio", "Responsivo"],
  },
];

export default function Projetos() {
  return (
    <div className="grid auto-rows-fr grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
      {projetos.map((proj, index) => (
        <AnimateOnScroll key={index} animation="fade-up" delay={Math.min(index * 150, 600)} className="h-full">
          <NotchedProjectCard
            title={proj.titulo}
            description={proj.descricao}
            image={proj.imagemSrc ?? proj.posterSrc ?? ""}
            imageAlt={proj.titulo}
            href={proj.link}
            badge={proj.badge}
            tags={proj.tags}
            monochrome
            accent="#25D366"
            accentForeground="#090909"
          />
        </AnimateOnScroll>
      ))}
    </div>
  
  );
}
