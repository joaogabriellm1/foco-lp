import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useState } from "react";
import { colors, site } from "@/styles/theme";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import { PrimaryButton } from "@/components/UI/PrimaryButton";

const FAQ_ITEMS = [
  {
    question: "O certificado é reconhecido pelo MEC?",
    answer:
      "Sim. Fornecemos cursos livres e emitimos certificado de horas complementares aceito por faculdades e empregadores.",
  },
  {
    question: "A prática é real ou simulada?",
    answer:
      "A prática é supervisionada e realizada em colegas, para aproximar o aluno da vivência real do procedimento.",
  },
  {
    question: "Um dia é suficiente para aprender?",
    answer:
      "O curso foi estruturado para oferecer base teórica e prática intensiva, com foco em segurança inicial e melhor entendimento da técnica.",
  },
  {
    question: "Onde o curso acontece?",
    answer:
      "As aulas acontecem presencialmente em Rio Verde, em ambiente seguro e climatizado. O endereço é informado após a confirmação.",
  },
  {
    question: "O curso é só para biomédicos?",
    answer:
      "Não. Os cursos atendem estudantes e diferentes profissionais da área da saúde, de acordo com a proposta de cada turma.",
  },
  {
    question: "Como saber datas e valores?",
    answer:
      "As informações de turma, disponibilidade e condições são passadas diretamente pelo WhatsApp.",
  },
];

const WA_DUVIDAS = encodeURIComponent(
  "Oi! Quero tirar algumas dúvidas sobre os cursos da Foco",
);

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Box
      cursor="pointer"
      onClick={() => setOpen((p) => !p)}
      borderBottom="1.5px solid"
      borderColor={"#2BB0FF"}
      transition="border-color 0.2s"
    >
      <Flex
        alignItems="center"
        justifyContent="space-between"
        pt={4}
        pb="12px"
        gap={4}
      >
        <Text
          fontWeight={500}
          fontSize={{ base: "sm", md: "md" }}
          color={colors.gray100}
          lineHeight={1.4}
          letterSpacing="0.08em"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          {question}
        </Text>
        <Box
          flexShrink={0}
          color={"#2BB0FF"}
          fontSize="22px"
          fontWeight={300}
          lineHeight={1}
          transition="all 0.2s"
        >
          {open ? "−" : "+"}
        </Box>
      </Flex>
      {open && (
        <Box pb="12px">
          <Text
            fontSize={{ base: "sm", md: "md" }}
            fontWeight={700}
            color={colors.gray200}
            lineHeight={1.65}
          >
            {answer}
          </Text>
        </Box>
      )}
    </Box>
  );
}

function FAQ() {
  const { ref, visible } = useInView();

  return (
    <Box
      as="section"
      id="faq"
      ref={ref}
      bg={colors.primary400}
      px={{ base: 5, xl: 0 }}
      pr={{ xl: 16 }}
      py={{ base: 14, xl: 20 }}
    >
      <Flex
        w="full"
        flexDir={{ base: "column", xl: "row" }}
        gap={10}
        alignItems={{ base: "center", xl: "flex-start" }}
        justifyContent={{ base: "center", xl: "space-between" }}
      >
        {/* Coluna esquerda — imagem + título (só desktop) */}
        <Box
          display={{ base: "none", xl: "block" }}
          w="600px"
          flexShrink={0}
          h="500px"
          borderRadius="20px"
          overflow="hidden"
          position="relative"
          style={fadeLeft(visible, 0)}
        >
          <Image
            src="/faq.png"
            alt="Dúvidas frequentes"
            fill
            sizes="600px"
            style={{
              objectFit: "cover",
              objectPosition: "bottom",
              opacity: 0.2,
            }}
          />
          <Box
            position="absolute"
            inset={0}
            style={{
              background:
                "linear-gradient(to top, rgba(2,53,83,0.95) 0%, rgba(2,53,83,0.4) 55%, transparent 100%)",
            }}
          />
          <Flex
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            pt={8}
            px={8}
            flexDir="column"
            gap="20px"
            alignItems="flex-end"
            textAlign="right"
          >
            <Text
              as="h2"
              fontSize={{ md: "36px", xl: "42px" }}
              fontWeight={600}
              color={colors.gray100}
              lineHeight={1.2}
              letterSpacing="-0.5px"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Dúvidas <br /> frequentes
            </Text>
            <Text
              fontSize="17px"
              color={colors.gray200}
              lineHeight={1.65}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Separamos as perguntas que mais <br /> aparecem no atendimento
              para <br /> facilitar sua decisão.
            </Text>
          </Flex>
        </Box>

        {/* Coluna direita — FAQs */}
        <Flex
          flex="0.9"
          flexDir="column"
          gap="20px"
          justify="flex-start"
          w={{ base: "full", xl: "auto" }}
          maxW={{ base: "560px", xl: "none" }}
          mx={{ base: "auto", xl: "0" }}
          style={fadeRight(visible, 80)}
        >
          {/* Título e descrição — só mobile */}
          <Box display={{ base: "block", xl: "none" }} mb={2}>
            <Text
              as="h2"
              fontSize="28px"
              fontWeight={600}
              color={colors.gray100}
              lineHeight={1.2}
              letterSpacing="-0.5px"
              mb="16px"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Dúvidas frequentes
            </Text>
            <Text
              fontSize="15px"
              color={colors.gray200}
              lineHeight={1.65}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Separamos as perguntas que mais aparecem no atendimento para
              facilitar sua decisão.
            </Text>
          </Box>
          {FAQ_ITEMS.map(({ question, answer }) => (
            <FAQItem key={question} question={question} answer={answer} />
          ))}

          <Flex flexDir="column" alignItems="center" gap={2} mt={4}>
            <Text
              fontSize="sm"
              color={colors.gray100}
              fontWeight={700}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Não encontrou sua resposta?
            </Text>
            <PrimaryButton href={`${site.whatsappBase}${WA_DUVIDAS}`} external>
              Tirar dúvidas agora
            </PrimaryButton>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  );
}

export default FAQ;
