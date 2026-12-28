import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { colors, site } from "@/styles/theme";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

const NAV_ITEMS = [
  { label: "Início", href: "#" },
  { label: "Cursos", href: "#cursos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "FAQ", href: "#faq" },
];

const SOCIAL_ITEMS = [
  {
    href: "https://www.instagram.com/fococursoemsaude?igsh=eWN2djF2N283MWhq",
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: "https://www.facebook.com/share/1bpJC7zPiT/",
    icon: FaFacebook,
    label: "Facebook",
  },
  { href: site.whatsapp, icon: FaWhatsapp, label: "WhatsApp" },
];

function Footer() {
  return (
    <Box
      as="footer"
      id="contatos"
      bg={colors.primary300}
      px={{ base: 5, xl: 16 }}
      pt={14}
      pb={8}
    >
      <Flex
        flexDir="column"
        alignItems="center"
        gap={8}
        maxW="1200px"
        mx="auto"
      >
        {/* Logo + Descrição */}
        <Flex flexDir="column" alignItems="center" gap="12px">
          <Link href="/">
            <Image
              src="/logo-header.png"
              alt="FOCO Capacitação"
              width={148}
              height={46}
              style={{ objectFit: "contain" }}
            />
          </Link>
          <Text
            fontSize="sm"
            color={colors.gray200}
            lineHeight={1.65}
            textAlign="center"
            maxW="300px"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Cursos presenciais em Rio Verde, com foco em prática, técnica e
            segurança
          </Text>
        </Flex>

        {/* Nav links */}
        <Flex gap={{ base: 6, md: 10 }} flexWrap="wrap" justifyContent="center">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link key={label} href={href}>
              <Text
                fontSize={{ base: "13px", md: "16px" }}
                lineHeight="22px"
                fontWeight={500}
                color={colors.gray100}
                _hover={{ textDecoration: "underline" }}
                transition="all 0.2s"
                cursor="pointer"
              >
                {label}
              </Text>
            </Link>
          ))}
        </Flex>

        {/* Ícones sociais */}
        <Flex gap="50px" alignItems="center">
          {SOCIAL_ITEMS.map(({ href, icon: Icon, label }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Box
                color="white"
                opacity={0.8}
                _hover={{ opacity: 1 }}
                transition="all 0.2s"
                cursor="pointer"
              >
                <Icon size={42} color="white" />
              </Box>
            </Link>
          ))}
        </Flex>

        {/* Divider + aviso legal */}
        <Box w="full">
          <Text
            display={{ base: "none", md: "block" }}
            fontSize="xs"
            color={colors.secondary100}
            opacity={0.4}
            textAlign="right"
            mt={-12}
            mr={-10}
            mb={2}
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Cursos livres. Para dúvidas, consulte <br /> a coordenação via
            WhatsApp.
          </Text>
          <Box
            w="90vw"
            h="2px"
            bg="rgba(255,255,255,0.1)"
            position="relative"
            left="50%"
            style={{ transform: "translateX(-50%)" }}
          />
        </Box>

        {/* Aviso legal mobile */}
        <Text
          display={{ base: "block", md: "none" }}
          fontSize="xs"
          color={colors.secondary100}
          opacity={0.4}
          textAlign="center"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Cursos livres. Para dúvidas, consulte <br /> a coordenação via
          WhatsApp.
        </Text>

        {/* Copyright */}
        <Text
          fontSize="xs"
          color={colors.gray100}
          fontWeight={500}
          opacity={0.4}
          textAlign="center"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          © {new Date().getFullYear()} Criativiarte. Todos os direitos
          reservados.
        </Text>
      </Flex>
    </Box>
  );
}

export default Footer;
