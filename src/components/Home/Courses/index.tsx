import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { colors, site } from "@/styles/theme";
import { useInView, fadeUp } from "@/hooks/useInView";
import { SectionHeading } from "@/components/UI/SectionHeading";
import type { Course } from "@prisma/client";

function CourseCard({ course }: { course: Course }) {
  const [hovered, setHovered] = useState(false);
  const isAvailable = course.status === "available";
  const waMsg = encodeURIComponent(
    isAvailable
      ? `Olá! Gostaria de me inscrever no curso ${course.name}`
      : `Olá! Gostaria de entrar na lista de espera do curso ${course.name}`,
  );

  return (
    <Box
      position="relative"
      w={{ base: "274px", md: "345px" }}
      h={{ base: "342px", md: "640px" }}
      borderRadius="14px"
      overflow="hidden"
      flexShrink={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={course.img}
        alt={course.name}
        fill
        sizes="(max-width: 768px) 274px, 345px"
        style={{ objectFit: "cover" }}
      />
      {/* Gradiente inferior */}
      <Box
        position="absolute"
        inset={0}
        style={{
          background:
            "linear-gradient(to top, #101010 0%, rgba(10,10,10,0.7) 45%, transparent 75%)",
        }}
      />
      {/* Textos e botão */}
      <Flex
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        p={6}
        flexDir="column"
        gap={3}
        zIndex={1}
      >
        <Box
          style={{
            transform: hovered ? "translateY(60px)" : "translateY(0)",
            transition: "transform 0.3s",
          }}
        >
          <Text
            fontSize="16px"
            fontWeight={700}
            color={colors.gray100}
            lineHeight={1.35}
            mb="6px"
            style={{ fontFamily: "var(--font-tenor), serif" }}
          >
            {course.name}
          </Text>
          <Text
            fontSize="11px"
            lineHeight="14px"
            color={colors.accentBlue}
            fontWeight={500}
          >
            {isAvailable ? "Disponível" : "Em breve"}
          </Text>
        </Box>
        <Text
          fontSize="13px"
          color={colors.gray100}
          lineHeight={1.6}
          style={{
            opacity: hovered ? 0 : 0.85,
            transition: "opacity 0.3s",
            fontFamily: "var(--font-tenor), serif",
          }}
        >
          {course.summary}
        </Text>
        <Link
          href={`${site.whatsappBase}${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Box
            mt={1}
            bg={colors.secondary200}
            color={colors.gray100}
            px="20px"
            py="10px"
            borderRadius="8px"
            fontSize="13px"
            fontWeight={700}
            textAlign="center"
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
            {isAvailable
              ? "Iniciar minha inscrição"
              : "Entrar na lista de espera"}
          </Box>
        </Link>
      </Flex>
    </Box>
  );
}

function Courses() {
  const { ref, visible } = useInView();
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then(setCourses)
      .catch(() => {});
  }, []);

  return (
    <Box
      as="section"
      id="cursos"
      ref={ref}
      bg={colors.secondary500}
      py={{ base: 14, xl: 20 }}
    >
      <Box maxW="1200px" mx="auto" px={{ base: 5, xl: 16 }}>
        <Box textAlign="center" mb="120px" style={fadeUp(visible, 0)}>
          <SectionHeading color={colors.gray100}>
            Conheça nossos cursos
          </SectionHeading>
          <Text
            fontSize={{ base: "16px", md: "20px", xl: "24px" }}
            color={colors.gray200}
            fontWeight={500}
            maxW="650px"
            mx="auto"
            lineHeight={1.65}
            style={{ fontFamily: "var(--font-tenor), serif" }}
          >
            Escolha o curso que faz sentido para o seu momento, clique e fale
            com a gente para mais informações.
          </Text>
        </Box>
      </Box>

      {courses.length > 0 && (
        <Box overflow="hidden">
          <Flex
            gap={5}
            style={{
              width: "max-content",
              animation: visible ? "marquee-rtl 90s linear infinite" : "none",
            }}
          >
            {[...courses, ...courses].map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </Flex>
        </Box>
      )}
    </Box>
  );
}

export default Courses;
