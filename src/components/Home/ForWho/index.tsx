import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useState } from "react";
import { colors } from "@/styles/theme";
import { useInView, fadeUp } from "@/hooks/useInView";
import { SecondaryButton } from "@/components/UI/SecondaryButton";
import { BsSpeedometer2 } from "react-icons/bs";
import { MdOutlineAddAPhoto } from "react-icons/md";
import { TbNurse } from "react-icons/tb";
import { GrMapLocation } from "react-icons/gr";
import { GiTransparentTubes } from "react-icons/gi";

const AUDIENCE = [
  {
    bold: "Estudantes da área da saúde",
    rest: " que querem sair da teoria e se sentir mais preparados",
    img: "/benefits/card_1.png",
  },
  {
    bold: "Biomédicos, farmacêuticos, enfermeiros e técnicos",
    rest: " que buscam mais segurança na execução",
    img: "/benefits/card_2.png",
  },
  {
    bold: "Profissionais que precisam reforçar a prática",
    rest: " e atualizar conhecimentos com aplicação real",
    img: "/benefits/card_3.png",
  },
];

const DIFFERENTIALS = [
  {
    icon: BsSpeedometer2,
    topic: "Formato intensivo",
    rest: "foco no domínio técnico, não apenas certificado",
  },
  {
    icon: MdOutlineAddAPhoto,
    topic: "Foco em segurança",
    rest: "metodologia que prioriza a técnica, confiança e aplicação",
  },
  {
    icon: TbNurse,
    topic: "Prática real supervisionada",
    rest: "voltada à rotina profissional",
  },
  {
    icon: GiTransparentTubes,
    topic: "Teoria na medida certa",
    rest: "para você entender o que está fazendo e por quê",
  },
  {
    icon: GrMapLocation,
    topic: "Aula presencial",
    rest: "contato real com procedimentos",
  },
];

function AudienceCard({
  bold,
  rest,
  img,
}: {
  bold: string;
  rest: string;
  img: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Box
      position="relative"
      borderRadius="16px"
      overflow="hidden"
      h={{ base: "260px", xl: "340px" }}
      cursor="pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={img}
        alt={bold}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        style={{ objectFit: "cover" }}
      />
      <Box
        position="absolute"
        inset={0}
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 50%, transparent 100%)",
          transition: "opacity 0.3s",
          opacity: hovered ? 0 : 1,
        }}
      />
      <Box
        position="absolute"
        inset={0}
        style={{
          background:
            "linear-gradient(to top, rgba(2,53,83,0.95) 0%, rgba(2,53,83,0.4) 50%, transparent 100%)",
          transition: "opacity 0.3s",
          opacity: hovered ? 1 : 0,
        }}
      />
      <Box position="absolute" bottom={0} left={0} right={0} p={5} zIndex={1}>
        <Text
          fontSize={{ base: "14px", md: "13px", xl: "15px" }}
          color="white"
          lineHeight={1.5}
          textAlign="center"
          maxW="90%"
          mx="auto"
        >
          <Box as="span" fontWeight={700}>
            {bold}
          </Box>
          {rest}
        </Text>
      </Box>
    </Box>
  );
}

function ForWho() {
  const { ref, visible } = useInView();

  return (
    <Box
      as="section"
      ref={ref}
      bg={colors.gray200}
      px={{ base: 5, xl: 16 }}
      py={{ base: 14, xl: 20 }}
    >
      <Flex
        flexDir="column"
        alignItems="center"
        maxW="1200px"
        mx="auto"
        gap={{ base: 10, xl: "100px" }}
      >
        {/* Título e descrição */}
        <Box
          textAlign="center"
          maxW={{ base: "680px", xl: "890px" }}
          style={fadeUp(visible, 0)}
        >
          {/* Mobile */}
          <Text
            as="h2"
            display={{ base: "block", md: "none" }}
            fontSize="26px"
            fontWeight={600}
            lineHeight={1.2}
            letterSpacing="-0.5px"
            mb="32px"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <Box as="span" color={colors.primary400}>
              Para quem sente falta{" "}
            </Box>
            <Box as="span" style={{ whiteSpace: "nowrap" }}>
              <Box as="span" color={colors.primary400}>
                da{" "}
              </Box>
              <Box as="span" color={colors.secondary200}>
                prática que o
              </Box>
            </Box>{" "}
            <Box as="span" color={colors.secondary200}>
              mercado exige
            </Box>
          </Text>

          {/* Desktop */}
          <Text
            as="h2"
            display={{ base: "none", md: "block" }}
            fontSize={{ md: "34px", xl: "42px" }}
            fontWeight={600}
            lineHeight={1.2}
            letterSpacing="-0.5px"
            mb="32px"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <Box as="span" color={colors.primary400}>
              Para quem sente falta{" "}
            </Box>
            <Box as="span" style={{ whiteSpace: "nowrap" }}>
              <Box as="span" color={colors.primary400}>
                da{" "}
              </Box>
              <Box as="span" color={colors.secondary200}>
                prática
              </Box>
            </Box>
            <br />
            <Box as="span" color={colors.secondary200}>
              que o mercado exige
            </Box>
          </Text>
          <Text
            fontSize={{ base: "16px", md: "20px", xl: "24px" }}
            lineHeight={1.65}
            color={colors.gray400}
            fontWeight={500}
          >
            A Foco foi pensada{" "}
            <Box as="span" fontWeight={700}>
              para quem quer ganhar mais prática e segurança na execução.
            </Box>{" "}
            Com nossa metodologia aplicada e prática orientada, você desenvolve
            habilidades essenciais para atuar com confiança no mercado.
          </Text>
        </Box>

        {/* Quem se beneficia — 3 imagens em linha */}
        <Flex
          flexDir="column"
          alignItems="center"
          w="full"
          style={fadeUp(visible, 80)}
        >
          <Text
            fontSize={{ base: "24px", md: "30px", xl: "34px" }}
            lineHeight="52px"
            fontWeight={500}
            color={colors.primary400}
            mb={8}
            textAlign="center"
          >
            Quem se beneficia
          </Text>
          <Box
            display="grid"
            gridTemplateColumns={{ base: "1fr", md: "1fr 1fr 1fr" }}
            gap={4}
            w="full"
          >
            {AUDIENCE.map(({ bold, rest, img }) => (
              <AudienceCard key={bold} bold={bold} rest={rest} img={img} />
            ))}
          </Box>
        </Flex>

        {/* Diferenciais */}
        <Flex
          flexDir="column"
          alignItems="center"
          w="full"
          style={fadeUp(visible, 160)}
        >
          <Text
            fontSize={{ base: "24px", md: "30px", xl: "34px" }}
            lineHeight="52px"
            fontWeight={500}
            textAlign="center"
            mb={8}
          >
            <Box as="span" color={colors.primary400}>
              Por que nossa prática{" "}
            </Box>
            <Box as="span" color={colors.secondary200}>
              funciona
            </Box>
          </Text>
          <Flex flexDir="column" gap="120px" w="full">
            {/* Linha 1 — 2 itens */}
            <Flex
              flexDir={{ base: "column", md: "row" }}
              justify="center"
              alignItems="center"
              gap={{ base: 8, xl: 16 }}
            >
              {DIFFERENTIALS.slice(0, 2).map(({ icon: Icon, topic, rest }) => (
                <Flex
                  key={topic}
                  flexDir="column"
                  alignItems="center"
                  textAlign="center"
                  gap={3}
                  maxW="400px"
                >
                  <Icon size={105} color={colors.secondary200} />
                  <Text fontSize="lg" color={colors.gray400} lineHeight={1.6}>
                    <Box as="span" fontWeight={700} color={colors.gray400}>
                      {topic}:{" "}
                    </Box>
                    {rest}
                  </Text>
                </Flex>
              ))}
            </Flex>
            {/* Linha 2 — 3 itens */}
            <Flex
              flexDir={{ base: "column", md: "row" }}
              justify="center"
              alignItems="center"
              gap={{ base: 8, xl: 16 }}
              w="full"
            >
              {DIFFERENTIALS.slice(2).map(({ icon: Icon, topic, rest }) => (
                <Flex
                  key={topic}
                  flexDir="column"
                  alignItems="center"
                  textAlign="center"
                  gap={3}
                  maxW="310px"
                >
                  <Icon size={105} color={colors.secondary200} />
                  <Text fontSize="lg" color={colors.gray400} lineHeight={1.6}>
                    <Box as="span" fontWeight={700} color={colors.gray400}>
                      {topic}:{" "}
                    </Box>
                    {rest}
                  </Text>
                </Flex>
              ))}
            </Flex>
          </Flex>
        </Flex>

        {/* Botão */}
        <Box style={fadeUp(visible, 240)}>
          <SecondaryButton href="#cursos">
            Conhecer cursos disponíveis
          </SecondaryButton>
        </Box>
      </Flex>
    </Box>
  );
}

export default ForWho;
