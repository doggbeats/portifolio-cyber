/* SOBRE MIM */

import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const Servicos = () => {
  return (
    <section className="py-14 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-center">
        <AnimateOnScroll animation="fade-left" className="order-1 lg:col-span-4 flex justify-center">
          <div className="relative w-52 h-64 sm:w-64 sm:h-80 md:w-80 md:h-[26rem] rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl hover:scale-[1.02] transition-transform duration-500">
            <Image
              src="/foto1.webp"
              alt="Minha Foto"
              fill
              sizes="(max-width: 640px) 208px, (max-width: 768px) 256px, 320px"
              className="object-cover object-[center_28%]"
            />
          </div>
        </AnimateOnScroll>

        <div className="order-2 lg:col-span-8 space-y-5 md:space-y-6">
          <AnimateOnScroll animation="fade-right">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              Sobre Mim
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={100}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Sou profissional de Tecnologia da Informação e Desenvolvedor Full Stack, formado em Tecnologia em Desenvolvimento Web, com experiência em Suporte Técnico, NOC, Monitoramento de Sistemas e desenvolvimento de aplicações web.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={200}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Atuo no desenvolvimento de soluções digitais, integrando conhecimentos de frontend, backend, bancos de dados e APIs para construir aplicações funcionais, seguras e eficientes.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={300}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Também atuo como Desenvolvedor Full Stack na <strong>CODE_PH – Assistência Técnica &amp; Soluções Digitais</strong>, microempresa que surgiu da identificação de uma necessidade e da iniciativa de transformar problemas em soluções tecnológicas. Nesse ambiente, desenvolvo projetos próprios e aplicações personalizadas, trabalhando desde a compreensão dos requisitos até a implementação e evolução dos sistemas.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={400}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Minha experiência em infraestrutura e monitoramento fortaleceu minha capacidade analítica, resolução de problemas e compreensão do funcionamento de ambientes tecnológicos.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={500}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Utilizo ferramentas de Inteligência Artificial como apoio na análise de problemas, no desenvolvimento e na criação de soluções, sempre aplicando meu conhecimento técnico para avaliar e aprimorar os resultados.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={600}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Atualmente, estou aprofundando meus conhecimentos em <strong>Engenharia de Software, Arquitetura de Sistemas e Engenharia de Inteligência Artificial</strong>, buscando evoluir na concepção e construção de soluções robustas, escaláveis e inteligentes.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-right" delay={700}>
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Meu propósito profissional é ir além da implementação de funcionalidades: quero compreender problemas, projetar arquiteturas e desenvolver sistemas completos, transformando conhecimento técnico em soluções que gerem valor para empresas e pessoas.
            </p>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Servicos;
