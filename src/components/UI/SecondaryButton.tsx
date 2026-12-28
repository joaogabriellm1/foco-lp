import { Box } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { colors } from "@/styles/theme";

type Props = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  fontSize?: string | object;
};

export function SecondaryButton({
  href,
  children,
  external,
  fontSize = { base: "sm", md: "md" },
}: Props) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <Box
        display="inline-block"
        bg={colors.gray100}
        border="2px solid"
        borderColor={colors.secondary200}
        color={colors.secondary200}
        px="24px"
        py="12px"
        borderRadius="8px"
        fontSize={fontSize}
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
        {children}
      </Box>
    </Link>
  );
}
