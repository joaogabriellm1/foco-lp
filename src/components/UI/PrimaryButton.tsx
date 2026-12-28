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

export function PrimaryButton({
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
        bg={colors.secondary200}
        color={colors.gray100}
        px="24px"
        py="12px"
        borderRadius="8px"
        fontSize={fontSize}
        fontWeight={700}
        cursor="pointer"
        border="2px solid transparent"
        boxShadow="0 4px 4px rgba(0,0,0,0.2)"
        _hover={{
          bg: colors.secondary100,
          borderColor: colors.secondary200,
          color: colors.secondary200,
        }}
        transition="all 0.2s"
      >
        {children}
      </Box>
    </Link>
  );
}
