import React, { useState, useEffect, useCallback } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { colors } from "@/styles/theme";
import {
  useInView,
  fadeUp,
  fadeLeft,
  fadeRight,
  fadeScale,
} from "@/hooks/useInView";

const IMAGES = [
  {
    src: "/training/content_1.png",
    alt: "Foco Capacitação — laboratório de análises clínicas",
  },
  { src: "/training/content_2.png", alt: "Foco Capacitação — aula prática" },
  {
    src: "/training/content_3.png",
    alt: "Foco Capacitação — estrutura e equipamentos",
  },
];

const TAGS = [
  "Experiência em Diagnóstico por Imagem",
  "Desde 2022 formando profissionais",
  "Experiência em Citologia Ginecológica",
];

function Tag({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <Box
      bg={colors.gray100}
      border="2px solid"
      borderColor={colors.secondary200}
      color={colors.secondary200}
      px="14px"
      py="7px"
      borderRadius="full"
      fontSize={{ base: "10px", md: "12px" }}
      fontWeight={600}
      letterSpacing="0.3px"
      style={style}
    >
      {children}
    </Box>
  );
}

function Sobre() {
  const { ref, visible } = useInView();
  const [active, setActive] = useState(0);

  const goTo = useCallback((i: number) => setActive(i), []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  /* ── shared blocks ─────────────────────────────────────── */

  const titleEl = (
    <Text
      as="h2"
      fontSize={{ base: "26px", md: "32px", xl: "40px" }}
      fontWeight={600}
      lineHeight={1.2}
      letterSpacing="-0.5px"
      color={colors.gray500}
      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
    >
      A formação que aproxima você da realidade das análises clínicas
    </Text>
  );

  const bodyText = (
    <Text
      fontSize={{ base: "15px", md: "16px", xl: "17px" }}
      fontWeight={500}
      color={colors.gray400}
      lineHeight={1.8}
      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
    >
      A Foco Capacitação{" "}
      <Box as="span" fontWeight={700}>
        nasceu da experiência de quem vivencia diariamente a rotina das análises
        clínicas
      </Box>{" "}
      e identificou uma necessidade recorrente: muitos profissionais concluem a
      graduação com uma boa base teórica, mas ainda sem a confiança necessária
      para executar procedimentos com segurança.
      <br />
      <br />À frente do projeto está{" "}
      <Box as="span" fontWeight={700}>
        Donília Alves Barros
      </Box>
      , biomédica formada pela PUC-GO desde 2001, com pós-graduação em
      Citopatologia Ginecológica (PUC-GO), Diagnóstico por Imagem (Albert
      Einstein - SP) e Uranálise e Parasitologia (INML). São{" "}
      <Box as="span" fontWeight={700}>
        mais de 20 anos de experiência de bancada
      </Box>{" "}
      que sustentam a abordagem prática de cada curso.
      <br />
      <br />
      Desde 2022, nossa missão é{" "}
      <Box as="span" fontWeight={700}>
        reduzir essa distância entre a sala de aula e a prática profissional.
      </Box>{" "}
      Desenvolvemos cursos presenciais que combinam fundamentação técnica e
      treinamento prático, proporcionando uma experiência de aprendizado que
      prepara o aluno para atuar com mais competência e tranquilidade.
      <br />
      <br />
      <Box as="span" fontWeight={700}>
        Acreditamos que uma formação de qualidade vai além da emissão de um
        certificado.
      </Box>{" "}
      Nosso compromisso é contribuir para a formação de profissionais cada vez
      mais qualificados, fortalecendo a excelência nas análises clínicas e
      promovendo uma atuação ética, responsável e comprometida com a vida.
    </Text>
  );

  const calloutAndButton = (
    <Flex flexDir="column" alignItems="center" gap="24px">
      <Text
        fontSize={{ base: "16px", md: "17px", xl: "18px" }}
        color={colors.secondary300}
        fontWeight={400}
        lineHeight={1.5}
        textAlign="center"
        style={{ fontFamily: "var(--font-tenor), serif" }}
      >
        Construa sua experiência prática com quem vive <br /> a rotina da
        profissão.
      </Text>
      <Link href="#cursos">
        <Box
          display="inline-block"
          bg={colors.gray100}
          border="2px solid"
          borderColor={colors.secondary200}
          color={colors.secondary200}
          px="24px"
          py="12px"
          borderRadius="8px"
          fontSize={{ base: "sm", md: "md" }}
          fontWeight={600}
          cursor="pointer"
          _hover={{
            bg: "white",
            borderColor: colors.primary300,
            color: colors.primary400,
          }}
          transition="all 0.2s"
          style={{ fontFamily: "var(--font-tenor), serif" }}
        >
          Conheça nossos cursos
        </Box>
      </Link>
    </Flex>
  );

  const carouselEl = (
    <Box
      position="relative"
      borderRadius="22px"
      overflow="hidden"
      h={{ base: "520px", lg: "842.6px" }}
    >
      {IMAGES.map(({ src, alt }, i) => (
        <Box
          key={src}
          position="absolute"
          inset={0}
          style={{
            opacity: active === i ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            style={{ objectFit: "cover" }}
          />
        </Box>
      ))}
    </Box>
  );

  const dotsEl = (
    <Flex justifyContent="center" gap={2} mt={4}>
      {IMAGES.map((_, i) => (
        <Box
          key={i}
          h="8px"
          borderRadius="full"
          cursor="pointer"
          onClick={() => goTo(i)}
          transition="all 0.35s ease"
          style={{ width: active === i ? "24px" : "8px" }}
          bg={active === i ? colors.secondary200 : colors.gray300}
        />
      ))}
    </Flex>
  );

  /* ── render ─────────────────────────────────────────────── */

  return (
    <Box
      as="section"
      id="sobre"
      ref={ref}
      bg={colors.gray100}
      px={{ base: 5, xl: 16 }}
      py={{ base: 14, xl: 20 }}
    >
      {/* ── MOBILE / TABLET: título → tags → imagem → texto → btn ── */}
      <Flex
        display={{ base: "flex", lg: "none" }}
        flexDir="column"
        gap="32px"
        style={fadeUp(visible, 0)}
      >
        {titleEl}

        {/* Tags invertidas no mobile: linha 2 primeiro, linha 1 depois */}
        <Flex flexDir="column" alignItems="center" gap={3}>
          <Flex gap={3}>
            <Tag>{TAGS[1]}</Tag>
            <Tag>{TAGS[2]}</Tag>
          </Flex>
          <Tag>{TAGS[0]}</Tag>
        </Flex>

        <Box>
          {carouselEl}
          {dotsEl}
        </Box>

        {bodyText}
        {calloutAndButton}
      </Flex>

      {/* ── DESKTOP: 2 colunas ── */}
      <Flex
        display={{ base: "none", lg: "flex" }}
        maxW="1200px"
        mx="auto"
        gap={16}
        alignItems="center"
      >
        {/* Coluna esquerda */}
        <Flex flex={1} flexDir="column" gap="32px" style={fadeLeft(visible, 0)}>
          {titleEl}
          {bodyText}
          {calloutAndButton}
        </Flex>

        {/* Coluna direita */}
        <Flex
          flex={1}
          flexDir="column"
          gap="32px"
          minW="420px"
          style={fadeRight(visible, 120)}
        >
          {/* Tag linha 1 — acima da imagem */}
          <Flex justifyContent="center">
            <Tag style={fadeScale(visible, 0)}>{TAGS[0]}</Tag>
          </Flex>

          {/* Imagem + tag linha 2 sobrepondo o topo */}
          <Box position="relative">
            <Flex
              position="absolute"
              top={0}
              left={0}
              right={0}
              justifyContent="center"
              gap={3}
              zIndex={2}
              style={{ transform: "translateY(-50%)" }}
            >
              <Tag style={fadeScale(visible, 250)}>{TAGS[1]}</Tag>
              <Tag style={fadeScale(visible, 500)}>{TAGS[2]}</Tag>
            </Flex>
            {carouselEl}
            {dotsEl}
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}

export default Sobre;
