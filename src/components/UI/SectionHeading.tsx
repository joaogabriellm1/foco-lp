import { Text } from "@chakra-ui/react";
import React from "react";
import { colors } from "@/styles/theme";

type Props = {
  children: React.ReactNode;
  color?: string;
  fontSize?: string | object;
  mb?: string | number;
};

export function SectionHeading({
  children,
  color = colors.primary400,
  fontSize = { base: "26px", md: "34px", xl: "42px" },
  mb = "24px",
}: Props) {
  return (
    <Text
      as="h2"
      fontSize={fontSize}
      fontWeight={600}
      color={color}
      lineHeight={1.2}
      letterSpacing="-0.5px"
      mb={mb}
      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
    >
      {children}
    </Text>
  );
}
