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
    titulo: "E-commerce VIZION Store",
    descricao: "E-commerce de moda masculina desenvolvido com Next.js, React, TypeScript e Tailwind CSS, com catálogo, categorias, navegação responsiva, painel administrativo e dashboard para gerenciamento de clientes, pedidos, compras e estoque.",
    imagemSrc: "/images/loja-vizion.png",
    link: "https://vizion-leads.vercel.app/",
    badge: "E-commerce",
    tags: ["Next.js", "React", "TypeScript", "Dashboard"],
  },

    {
   titulo: "Buffet sr e sra gourmet",
    descricao: "Sr e Sra Gourmet | Buffet de alta gastronomia, especializado em eventos corporativos e sociais.",
    imagemSrc: "/images/Gourmet.jpg",
    link: "https://sresragourmet.vercel.app/",
    badge: "Site institucional",
    tags: ["Web", "Eventos", "Gastronomia"],
  },
    {
   titulo: "CODE_PH - Assistencia Técnica e Suporte em Informática",
    descricao: "CODE_PH | Assistência técnica e suporte em informática, com foco em soluções eficientes e confiáveis.",
    imagemSrc: "/images/Code_ph_assistencia.jpg",
    link: "https://asssistenciaph.vercel.app/",
    badge: "CODE_PH",
    tags: ["Assistência técnica", "Suporte", "Web"],
  },

   {
    titulo: "PDV - sistema de ponto de venda",
    descricao: "Sistema de ponto de venda desenvolvido com React e Node.js, com funcionalidades para gerenciamento de produtos, vendas e relatórios.",
    imagemSrc: "/images/pdv.jpg", 
    link: "https://pdv-vendas-balcao.vercel.app/",
    badge: "Sistema de vendas",
    tags: ["React", "Node.js", "PDV"],
  },
  {
    titulo: "Catalogo de Produto +  finalização via whatsapp",
    descricao: "Sistema de catálogo de produtos desenvolvido com React e Node.js, com funcionalidades para gerenciamento de produtos, vendas e finalização de pedidos via WhatsApp.",
    imagemSrc: "/images/catalago.jpg", 
    link: "https://catalago-whatsapp.vercel.app/",
    badge: "Catálogo digital",
    tags: ["React", "Node.js", "WhatsApp"],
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
