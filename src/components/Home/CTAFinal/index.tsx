import { Box, Text } from "@chakra-ui/react";
import { colors, site } from "@/styles/theme";
import { useInView, fadeUp } from "@/hooks/useInView";
import { SecondaryButton } from "@/components/UI/SecondaryButton";

const WA_MSG = encodeURIComponent(
  "Oi! Quero tirar algumas dúvidas sobre os cursos da Foco",
);

function CTAFinal() {
  const { ref, visible } = useInView();

  return (
    <Box as="section" ref={ref}>
      {/* Mobile: coluna — vermelho em cima, vídeo embaixo */}
      <Box display={{ base: "block", xl: "none" }}>
        {/* Área vermelha com conteúdo */}
        <Box bg={colors.secondary400} px={5} pt={10} pb={12} textAlign="center">
          <Text
            as="h2"
            fontSize={{ base: "22px", md: "32px" }}
            color="white"
            lineHeight={1.15}
            letterSpacing="-0.5px"
            mb="22px"
            fontWeight={500}
            style={{
              ...fadeUp(visible, 0),
              fontFamily: "var(--font-tenor), serif",
            }}
          >
            Se você quer mais segurança na prática, o próximo passo é falar com
            a gente
          </Text>
          <Text
            fontSize={{ base: "15px", md: "17px" }}
            color="white"
            opacity={0.8}
            lineHeight={1.65}
            mb="24px"
            style={{
              ...fadeUp(visible, 80),
              fontFamily: "var(--font-montserrat), sans-serif",
            }}
          >
            Tire dúvidas, consulte disponibilidade e{" "}
            <Box as="span" fontWeight={600}>
              receba orientação sobre o curso que mais combina com o seu momento
              profissional.
            </Box>
          </Text>
          <Box
            style={fadeUp(visible, 160)}
            display="flex"
            justifyContent="center"
          >
            <SecondaryButton href={`${site.whatsappBase}${WA_MSG}`} external>
              Iniciar inscrição agora
            </SecondaryButton>
          </Box>
        </Box>

        {/* Vídeo abaixo */}
        <Box w="full" h="260px" overflow="hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src="/cta.mp4" type="video/mp4" />
          </video>
        </Box>
      </Box>

      {/* Desktop: vídeo de fundo + overlay vermelho à esquerda */}
      <Box
        display={{ base: "none", xl: "block" }}
        position="relative"
        overflow="hidden"
        px={16}
        pt={16}
        pb={24}
      >
        {/* Vídeo de fundo */}
        <Box position="absolute" inset={0} zIndex={0}>
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src="/cta.mp4" type="video/mp4" />
          </video>
        </Box>

        {/* Overlay vermelho esquerda */}
        <Box
          position="absolute"
          top={0}
          left={0}
          w="60%"
          h="full"
          zIndex={1}
          bg="rgba(112,0,0,0.85)"
          pointerEvents="none"
        />

        {/* Conteúdo */}
        <Box maxW="650px" textAlign="left" position="relative" zIndex={2}>
          <Text
            as="h2"
            fontSize="44px"
            color="white"
            lineHeight={1.15}
            letterSpacing="-0.5px"
            mb="22px"
            fontWeight={500}
            style={{
              ...fadeUp(visible, 0),
              fontFamily: "var(--font-tenor), serif",
            }}
          >
            Se você quer mais segurança na prática, o próximo passo é falar com
            a gente
          </Text>
          <Text
            fontSize="21px"
            color="white"
            opacity={0.8}
            lineHeight={1.65}
            mb="42px"
            style={{
              ...fadeUp(visible, 80),
              fontFamily: "var(--font-montserrat), sans-serif",
            }}
          >
            Tire dúvidas, consulte disponibilidade e{" "}
            <Box as="span" fontWeight={600}>
              receba orientação sobre o curso que mais combina com o seu momento
              profissional.
            </Box>
          </Text>
          <Box style={fadeUp(visible, 160)}>
            <SecondaryButton href={`${site.whatsappBase}${WA_MSG}`} external>
              Iniciar inscrição agora
            </SecondaryButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default CTAFinal;
