import { Box, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { RiInstagramFill, RiHeartFill } from "react-icons/ri";
import { colors } from "@/styles/theme";
import { useInView, fadeUp } from "@/hooks/useInView";
import { SectionHeading } from "@/components/UI/SectionHeading";

const ROW1 = [
  {
    handle: "drfabiocastro",
    time: "162 sem",
    text: "Turma incível! Tenho certeza que vão aproveitar muito todo esse conhecimento profissional! Contem conosco sempre! 🥰",
  },
  {
    handle: "elb.asouza",
    time: "147 sem",
    text: "Eu te agradeço por todo ensinamento e realmente foi um dia muito produtivo com a colaboração de todos, equipe sensacional 👏😍",
  },
  {
    handle: "taycarine",
    time: "162 sem",
    text: "Obrigada a todos. Foi excelente o conteúdo e aprendizado que o curso nos trouxe! Nossa turma, os colegas também foram ótimos! Maravilhoso esse curso! Obrigada!",
  },
  {
    handle: "lucieneribeiro964",
    time: "162 sem",
    text: "Curso maravilhoso, professores excelentes, estou muito feliz, quem não fez faça vão amar a experiência.",
  },
];

const ROW2 = [
  {
    handle: "mararubia794",
    time: "118 sem",
    text: "Maravilhoso o curso, ótimo investimento 👏👏",
  },
  {
    handle: "telma_foliveira",
    time: "106 sem",
    text: "Foi um sucesso! aprendi muito! 👏👏",
  },
  {
    handle: "fernandaa_568",
    time: "5 sem",
    text: "Foi um dia muito produtivo, excelente profissional super indico.",
  },
  {
    handle: "ellensousa2466",
    time: "5 sem",
    text: "Foi tudo maravilhoso muito bom o aprendizado 😍 eu amei @eusoudoniliabarros 🤩",
  },
  {
    handle: "christinaoliveiramchir",
    time: "162 sem",
    text: "Curso excelente, professores nota mil em ensino, amei 😍😍😍😍😍",
  },
  {
    handle: "ahso1512",
    time: "162 sem",
    text: "Melhor curso da minha vida 😍",
  },
  {
    handle: "eulalia_sabta_apollo",
    time: "149 sem",
    text: "Amei o curso 😍 Parabéns 😍",
  },
  {
    handle: "dra.geizianecardoso",
    time: "162 sem",
    text: "Foi muito bom! Com certeza voltarei para mais cursos e indicarei 👏❤️",
  },
];

const ALL_ITEMS = [...ROW1, ...ROW2];

type CardItem = { handle: string; time: string; text: string };

function TestimonialCard({ handle, time, text, h }: CardItem & { h?: string }) {
  return (
    <Box
      w={{ base: "280px", md: "320px" }}
      h={h}
      flexShrink={0}
      bg="white"
      borderRadius="14px"
      p={4}
      boxShadow="0 4px 20px rgba(0,0,0,0.1)"
      display="flex"
      flexDir="column"
      justifyContent="center"
    >
      <Flex alignItems="center" mb={3} gap={1}>
        <Text
          fontSize="13px"
          fontWeight={600}
          color={colors.gray600}
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {handle}
        </Text>
        <Text
          fontSize="11px"
          color={colors.gray300}
          alignSelf="center"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {time}
        </Text>
      </Flex>

      <Flex
        justifyContent="space-between"
        alignItems="flex-start"
        gap={3}
        mb={3}
      >
        <Text
          fontSize="13px"
          color={colors.gray500}
          lineHeight={1.65}
          flex={1}
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {text}
        </Text>
        <RiHeartFill
          size={16}
          color="#ED4956"
          style={{ flexShrink: 0, marginTop: "2px" }}
        />
      </Flex>

      <Flex gap={3}>
        <Text fontSize="11px" color={colors.gray300} cursor="pointer">
          Respon...
        </Text>
        <Text fontSize="11px" color={colors.gray300} cursor="pointer">
          Responder com um...
        </Text>
        <Text fontSize="11px" color={colors.gray300} cursor="pointer">
          Ocul...
        </Text>
      </Flex>
    </Box>
  );
}

function MobileMarquee({ visible }: { visible: boolean }) {
  return (
    <Box
      display={{ base: "block", md: "none" }}
      overflow="hidden"
      h="440px"
      w="100%"
      bg="transparent"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
    >
      <Flex
        flexDir="column"
        gap={4}
        px={5}
        alignItems="center"
        bg="transparent"
        style={{
          animation: visible ? "marquee-up 60s linear infinite" : "none",
        }}
      >
        {[...ALL_ITEMS, ...ALL_ITEMS, ...ALL_ITEMS].map((t, i) => (
          <TestimonialCard
            key={i}
            handle={t.handle}
            time={t.time}
            text={t.text}
          />
        ))}
      </Flex>
    </Box>
  );
}

function DesktopMarqueeRow({
  items,
  direction,
  visible,
  cardH,
}: {
  items: CardItem[];
  direction: "rtl" | "ltr";
  visible: boolean;
  cardH?: string;
}) {
  return (
    <Box
      display={{ base: "none", md: "block" }}
      overflow="hidden"
      w="100vw"
      position="relative"
      left="50%"
      style={{ transform: "translateX(-50%)" }}
    >
      <Flex
        gap={5}
        px={5}
        style={{
          width: "max-content",
          animation: visible
            ? `marquee-${direction} 90s linear infinite`
            : "none",
        }}
      >
        {[...items, ...items].map((t, i) => (
          <TestimonialCard
            key={i}
            handle={t.handle}
            time={t.time}
            text={t.text}
            h={cardH}
          />
        ))}
      </Flex>
    </Box>
  );
}

function SocialProof() {
  const { ref, visible } = useInView();

  return (
    <Box
      as="section"
      ref={ref}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
      style={{
        background: "linear-gradient(to bottom, #1377B3 0%, #3589BB 100%)",
      }}
    >
      <Box px={{ base: 5, xl: 16 }}>
        <Flex
          flexDir="column"
          alignItems="center"
          maxW="1200px"
          mx="auto"
          gap={0}
        >
          <Box textAlign="center" mb="40px" style={fadeUp(visible, 0)}>
            <SectionHeading color={colors.gray100}>
              Quem já fez sente a diferença na prática
            </SectionHeading>
            <Text
              fontSize={{ base: "14px", md: "16px", xl: "18px" }}
              color={colors.gray100}
              fontWeight={500}
              maxW="720px"
              mx="auto"
              lineHeight={1.65}
            >
              <Box as="span" fontWeight={700}>
                A Foco nasceu para oferecer uma formação mais útil, mais
                aplicada e mais segura
              </Box>{" "}
              para quem precisa desenvolver habilidade de verdade na prática.
            </Text>
          </Box>
        </Flex>
      </Box>

      {/* Mobile: uma coluna vertical */}
      <MobileMarquee visible={visible} />

      {/* Desktop: duas linhas horizontais */}
      <Flex display={{ base: "none", md: "flex" }} flexDir="column" gap={5}>
        <DesktopMarqueeRow items={ROW1} direction="rtl" visible={visible} />
        <DesktopMarqueeRow
          items={ROW2}
          direction="ltr"
          visible={visible}
          cardH="150px"
        />
      </Flex>

      <Box px={{ base: 5, xl: 16 }}>
        <Flex flexDir="column" alignItems="center" maxW="1200px" mx="auto">
          <Box textAlign="center" mt="40px" style={fadeUp(visible, 80)}>
            <Text
              fontSize={{ base: "13px", md: "14px", xl: "15px" }}
              color={colors.gray100}
              lineHeight={1.65}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Confira alguns depoimentos publicados no Instagram. Acesse nosso
              perfil:
            </Text>
            <Link
              href="https://instagram.com/fococursoemsaude"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Flex
                display="inline-flex"
                alignItems="center"
                gap={2}
                mt={2}
                cursor="pointer"
                _hover={{
                  textDecoration: "underline",
                  textDecorationColor: colors.gray100,
                }}
              >
                <Text
                  fontSize={{ base: "15px", md: "18px", xl: "21px" }}
                  fontWeight={700}
                  color={colors.gray100}
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  @fococursoemsaude
                </Text>
                <RiInstagramFill size={20} color={colors.gray100} />
              </Flex>
            </Link>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}

export default SocialProof;
