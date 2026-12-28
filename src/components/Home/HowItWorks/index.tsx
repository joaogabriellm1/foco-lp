import { Box, Flex, Text } from "@chakra-ui/react";
import { RiWhatsappLine, RiMapPin2Line, RiTestTubeLine } from "react-icons/ri";
import { colors, site } from "@/styles/theme";
import { useInView, fadeUp } from "@/hooks/useInView";
import { GrGroup } from "react-icons/gr";
import { PiCertificateLight } from "react-icons/pi";
import { LuClipboardCheck } from "react-icons/lu";
import { SectionHeading } from "@/components/UI/SectionHeading";
import { PrimaryButton } from "@/components/UI/PrimaryButton";
import React from "react";

const WA_MSG = encodeURIComponent(
  "Olá! Quero conhecer melhor a Foco e entender como funciona a inscrição.",
);

const STEPS = [
  {
    icon: RiWhatsappLine,
    topic: "Inscrição por WhatsApp",
    rest: "envie o nome do curso e receba orientações direto no chat",
  },
  {
    icon: GrGroup,
    topic: "Confirmação da turma e orientações",
    rest: "você recebe horário, local e tudo que precisa saber",
  },
  {
    icon: RiMapPin2Line,
    topic: "Aula presencial em Rio Verde",
    rest: "ambiente seguro e climatizado, preparado para prática",
  },
  {
    icon: LuClipboardCheck,
    topic: "Base teórica objetiva",
    rest: "fundamentos na medida certa para sustentar a prática",
  },
  {
    icon: RiTestTubeLine,
    topic: "Prática supervisionada",
    rest: "vivência do procedimento com foco em segurança técnica",
  },
  {
    icon: PiCertificateLight,
    topic: "Certificação",
    rest: "certificado reconhecido pelo MEC ao concluir o curso",
  },
];

function StepCard({ icon: Icon, topic, rest }: (typeof STEPS)[number]) {
  return (
    <Flex flexDir="column" alignItems="center" textAlign="center" maxW="310px">
      <Icon size={105} color={colors.primary300} />
      <Text
        fontSize="24px"
        fontWeight={400}
        color={colors.primary400}
        lineHeight={1.3}
        mt="32px"
        mb="22px"
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        {topic}
      </Text>
      <Text
        fontSize="16px"
        color={colors.gray400}
        lineHeight={1.6}
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        {rest}
      </Text>
    </Flex>
  );
}

function HowItWorks() {
  const { ref, visible } = useInView();

  return (
    <Box
      as="section"
      id="como-funciona"
      ref={ref}
      bg={colors.gray100}
      px={{ base: 5, xl: 16 }}
      py={{ base: 14, xl: 20 }}
    >
      <Flex
        flexDir="column"
        alignItems="center"
        maxW="1200px"
        mx="auto"
        gap="0"
      >
        {/* Título e descrição */}
        <Box
          textAlign="center"
          maxW={{ base: "680px", xl: "full" }}
          mb="50px"
          style={fadeUp(visible, 0)}
        >
          <SectionHeading color={colors.primary400}>
            Entenda como funciona sua jornada no curso
          </SectionHeading>
          <Text
            fontSize={{ base: "16px", md: "20px", xl: "24px" }}
            lineHeight={1.65}
            color={colors.gray400}
            fontWeight={500}
            maxW="1056px"
            mx="auto"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            A inscrição é direta, a comunicação é rápida e o curso é organizado
            para que você aproveite o dia com clareza, segurança e foco no
            aprendizado.
          </Text>
        </Box>

        {/* Steps — 2 linhas de 3 */}
        <Flex
          flexDir="column"
          alignItems="center"
          w="full"
          gap="55px"
          mb="42px"
          style={fadeUp(visible, 80)}
        >
          {[STEPS.slice(0, 3), STEPS.slice(3)].map((group, i) => (
            <Flex
              key={i}
              flexDir={{ base: "column", md: "row" }}
              justify="center"
              alignItems="center"
              gap={{ base: 8, xl: 16 }}
            >
              {group.map((step) => (
                <StepCard key={step.topic} {...step} />
              ))}
            </Flex>
          ))}
        </Flex>

        {/* Botão */}
        <Box style={fadeUp(visible, 160)}>
          <PrimaryButton href={`${site.whatsappBase}${WA_MSG}`} external>
            Iniciar minha inscrição agora
          </PrimaryButton>
        </Box>
      </Flex>
    </Box>
  );
}

export default HowItWorks;
