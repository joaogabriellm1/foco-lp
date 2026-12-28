import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import {
  RiCloseLine,
  RiWhatsappLine,
  RiInstagramLine,
  RiArrowDownSLine,
  RiFacebookCircleLine,
} from "react-icons/ri";
import { colors, site } from "@/styles/theme";
import { TbMenu3 } from "react-icons/tb";
import { PrimaryButton } from "@/components/UI/PrimaryButton";

const NAV_ITEMS = [
  { label: "Cursos", href: "#cursos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre a FOCO", href: "#sobre" },
  { label: "FAQ", href: "#faq" },
];

const CONTACT_LINKS = [
  { label: "WhatsApp", href: site.whatsapp, icon: RiWhatsappLine },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fococursoemsaude?igsh=eWN2djF2N283MWhq",
    icon: RiInstagramLine,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1bpJC7zPiT/",
    icon: RiFacebookCircleLine,
  },
];

function NavLink({
  label,
  href,
  onClick,
}: {
  label: string;
  href: string;
  onClick: () => void;
}) {
  return (
    <Link href={href} onClick={onClick}>
      <Text
        fontSize="16px"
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
  );
}

function ContactsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <Box position="relative" ref={ref}>
      <Flex
        alignItems="center"
        gap={1}
        cursor="pointer"
        onClick={() => setOpen((p) => !p)}
      >
        <Text
          fontSize="16px"
          lineHeight="22px"
          fontWeight={500}
          color={colors.gray100}
          _hover={{ textDecoration: "underline" }}
          transition="all 0.2s"
        >
          Contatos
        </Text>
        <Box
          style={{
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            display: "inline-flex",
          }}
        >
          <RiArrowDownSLine size={18} color={colors.gray100} />
        </Box>
      </Flex>

      {open && (
        <Box
          position="absolute"
          top="calc(100% + 12px)"
          left="50%"
          style={{ transform: "translateX(-50%)" }}
          bg={colors.primary300}
          borderRadius="10px"
          boxShadow="0 8px 24px rgba(0,0,0,0.2)"
          overflow="hidden"
          minW="160px"
          zIndex={200}
        >
          {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <Flex
                alignItems="center"
                gap={3}
                px={4}
                py={3}
                _hover={{ bg: colors.primary200 }}
                transition="all 0.15s"
              >
                <Icon size={18} color={colors.gray100} />
                <Text fontSize="14px" fontWeight={500} color={colors.gray100}>
                  {label}
                </Text>
              </Flex>
            </Link>
          ))}
        </Box>
      )}
    </Box>
  );
}

function MobileContactsMenu({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <Box borderBottom="1px solid" borderColor="rgba(255,255,255,0.15)" pb={4}>
      <Flex
        alignItems="center"
        gap={1}
        cursor="pointer"
        onClick={() => setOpen((p) => !p)}
      >
        <Text
          fontSize="16px"
          lineHeight="22px"
          fontWeight={500}
          color={colors.gray100}
        >
          Contatos
        </Text>
        <Box
          style={{
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            display: "inline-flex",
          }}
        >
          <RiArrowDownSLine size={18} color={colors.gray100} />
        </Box>
      </Flex>

      {open && (
        <Flex flexDir="column" gap={3} pl={2} mt={3}>
          {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <Flex alignItems="center" gap={2}>
                <Icon size={16} color={colors.gray100} />
                <Text fontSize="14px" fontWeight={500} color={colors.gray100}>
                  {label}
                </Text>
              </Flex>
            </Link>
          ))}
        </Flex>
      )}
    </Box>
  );
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const { pathname } = useRouter();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <Box
        as="header"
        bg={colors.primary300}
        py="20px"
        display="flex"
        justifyContent="center"
      >
        <Link href="/">
          <Image
            src="/logo-header.png"
            alt="FOCO Capacitação"
            width={172}
            height={54}
            style={{ objectFit: "contain" }}
            priority
          />
        </Link>
      </Box>
    );
  }

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={100}
      bg={colors.primary300}
    >
      <Flex
        alignItems="center"
        justifyContent="space-between"
        py="28px"
        px={{ base: 4, xl: 16 }}
        maxW="1400px"
        mx="auto"
      >
        {/* Logo */}
        <Link href="/" onClick={close}>
          <Image
            src="/logo-header.png"
            alt="FOCO Capacitação"
            width={172}
            height={54}
            style={{ objectFit: "contain" }}
            priority
          />
        </Link>

        {/* Nav desktop */}
        <Flex
          as="nav"
          gap="56px"
          display={{ base: "none", xl: "flex" }}
          alignItems="center"
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <NavLink key={label} label={label} href={href} onClick={close} />
          ))}
          <ContactsDropdown />
        </Flex>

        {/* CTA desktop */}
        <Box display={{ base: "none", xl: "block" }}>
          <PrimaryButton href="#cursos">
            Conhecer cursos disponíveis
          </PrimaryButton>
        </Box>

        {/* Hamburguer */}
        <Box
          display={{ base: "flex", xl: "none" }}
          alignItems="center"
          cursor="pointer"
          color="white"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <RiCloseLine size={26} /> : <TbMenu3 size={38} />}
        </Box>
      </Flex>

      {/* Menu mobile — 223px, alinhado à direita */}
      {isOpen && (
        <Box
          display={{ base: "flex", xl: "none" }}
          flexDir="column"
          position="absolute"
          top="100%"
          right={0}
          w="223px"
          bg={colors.primary300}
          boxShadow="0 8px 24px rgba(0,0,0,0.15)"
          zIndex={100}
          py={4}
          px={5}
          gap={4}
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <Box
              key={label}
              borderBottom="1px solid"
              borderColor="rgba(255,255,255,0.15)"
              pb={4}
            >
              <NavLink label={label} href={href} onClick={close} />
            </Box>
          ))}

          <MobileContactsMenu onClose={close} />
        </Box>
      )}
    </Box>
  );
}

export default Header;
