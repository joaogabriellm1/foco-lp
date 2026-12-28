import Head from "next/head";
import { site } from "@/styles/theme";
import Hero from "@/components/Home/Hero";
import ForWho from "@/components/Home/ForWho";
import Courses from "@/components/Home/Courses";
import HowItWorks from "@/components/Home/HowItWorks";
import SocialProof from "@/components/Home/SocialProof";
import Sobre from "@/components/Home/Sobre";
import FAQ from "@/components/Home/FAQ";
import CTAFinal from "@/components/Home/CTAFinal";

const PAGE_TITLE = site.name;

export default function Home() {
  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={site.description} />
        <meta
          name="keywords"
          content="cursos de saúde, capacitação saúde, venopunção, coleta de sangue, biomédico, enfermagem, Rio Verde, cursos presenciais, certificado MEC"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <Hero />
        <ForWho />
        <Courses />
        <HowItWorks />
        <SocialProof />
        <Sobre />
        <FAQ />
        <CTAFinal />
      </main>
    </>
  );
}
