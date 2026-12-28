import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { colors, site } from "@/styles/theme";
import { PrimaryButton } from "@/components/UI/PrimaryButton";
import { SecondaryButton } from "@/components/UI/SecondaryButton";

function Hero() {
  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      px={{ base: 5, xl: 16 }}
      py={{ base: 16, md: 20, xl: 28 }}
      minH={{ base: "auto", md: "90vh" }}
      display="flex"
      alignItems="center"
    >
      {/* Imagem mobile */}
      <Box
        display={{ base: "block", xl: "none" }}
        position="absolute"
        inset={0}
        zIndex={0}
      >
        <Image
          src="/hero.png"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
      </Box>

      {/* Imagem desktop — 75% à direita */}
      <Box
        display={{ base: "none", xl: "block" }}
        position="absolute"
        top={0}
        right={0}
        bottom={0}
        w="75%"
        zIndex={0}
      >
        <Image
          src="/hero.png"
          alt=""
          fill
          sizes="75vw"
          style={{ objectFit: "cover", objectPosition: "left center" }}
          priority
        />
      </Box>

      {/* Gradiente mobile */}
      <Box
        display={{ base: "block", md: "none" }}
        position="absolute"
        inset={0}
        zIndex={1}
        style={{
          background:
            "linear-gradient(to right, rgba(63,133,176,0.6) 0%, rgba(63,133,176,0.6) 37.5%, transparent 62.5%)",
        }}
        pointerEvents="none"
      />

      {/* Gradiente md+ */}
      <Box
        display={{ base: "none", md: "block" }}
        position="absolute"
        inset={0}
        zIndex={1}
        style={{
          background:
            "linear-gradient(to right, #3F85B0 0%, #3F85B0 37.5%, transparent 62.5%)",
        }}
        pointerEvents="none"
      />

      <Box w="full" maxW="1200px" mx="auto" position="relative" zIndex={2}>
        {/* Badges */}
        <Flex
          flexWrap="wrap"
          gap={2}
          mb={6}
          style={{
            animation: "heroFadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 0ms both",
          }}
        >
          {[
            "Estudantes e profissionais da área da saúde",
            "Presencial em Rio Verde",
            "Curso de curta duração",
          ].map((tag) => (
            <Box
              key={tag}
              display="inline-flex"
              alignItems="center"
              bg={colors.primary100}
              border="1px solid"
              borderColor={colors.gray100}
              px="12px"
              py="6px"
              borderRadius="full"
            >
              <Text
                fontSize="14px"
                lineHeight="18px"
                fontWeight={500}
                color={colors.gray100}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {tag}
              </Text>
            </Box>
          ))}
        </Flex>

        {/* Título */}
        <Text
          as="h1"
          fontSize={{ base: "32px", md: "44px", xl: "56px" }}
          fontWeight={400}
          color="white"
          lineHeight={1.15}
          letterSpacing="-0.5px"
          mb={5}
          maxW="800px"
          style={{
            fontFamily: "var(--font-tenor), serif",
            animation: "heroFadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 100ms both",
          }}
        >
          Capacitação prática para quem precisa executar <br /> com segurança
        </Text>

        {/* Subtítulo */}
        <Text
          fontSize={{ base: "17px", md: "19px", xl: "21px" }}
          color="white"
          opacity={0.8}
          lineHeight={1.55}
          mb={4}
          maxW="620px"
          style={{
            fontFamily: "var(--font-montserrat), sans-serif",
            animation: "heroFadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 200ms both",
          }}
        >
          <Box as="span" fontWeight={700}>
            Para além do certificado:
          </Box>{" "}
          Domínio operacional, segurança e preparo para a rotina clínica.
        </Text>

        {/* Botões + MEC */}
        <Flex
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={6}
          style={{
            animation: "heroFadeIn 0.8s cubic-bezier(0.16,1,0.3,1) 400ms both",
          }}
          maxW="900px"
        >
          <Flex gap={4} flexWrap="wrap">
            <PrimaryButton href={site.whatsappMatricula} external>
              Fazer matrícula agora
            </PrimaryButton>
            <SecondaryButton href="#cursos">Nossos Cursos</SecondaryButton>
          </Flex>

          <Image
            src="/mec.png"
            alt="Certificado reconhecido pelo MEC"
            width={160}
            height={80}
            style={{ objectFit: "contain" }}
          />
        </Flex>
      </Box>
    </Box>
  );
}

export default Hero;
