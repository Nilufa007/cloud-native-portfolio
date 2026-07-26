import {
  Box,
  Button,
  HStack,
  Heading,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FiArrowRight, FiDownload } from "react-icons/fi";

import { colors } from "../../theme/colors";

const HeroContent = () => {
  return (
    <VStack
      align="flex-start"
      gap={5}
      w="100%"
      maxW="580px"
    >
      <Text
        color={colors.accent}
        fontWeight="700"
        fontSize="md"
      >
        👋 Hello, I'm
      </Text>

      <Heading
        color={colors.text}
        fontWeight="800"
        lineHeight={1}
        letterSpacing="-0.04em"
        fontSize={{
          base: "3xl",
          md: "5xl",
          lg: "6xl",
        }}
      >
        Most Nilufa{" "}
        <Text
          as="span"
          color={colors.accent}
        >
          Yeasmin
        </Text>
      </Heading>

      <Heading
        color={colors.muted}
        fontWeight="500"
        lineHeight={1.2}
        fontSize={{
          base: "xl",
          md: "2xl",
        }}
      >
        Cloud Native Engineer
      </Heading>

      <Box
        display="inline-flex"
        alignItems="center"
        gap={2}
        px={3}
        py={1.5}
        borderRadius="full"
        bg="rgba(255,255,255,.04)"
        border="1px solid rgba(255,255,255,.08)"
        backdropFilter="blur(12px)"
      >
        <Box
          w="6px"
          h="6px"
          borderRadius="full"
          bg="green.400"
        />

        <Text
          color={colors.text}
          fontSize="xs"
          fontWeight="500"
        >
          Available for Opportunities
        </Text>
      </Box>

      <Text
        color={colors.muted}
        maxW="520px"
        fontSize={{
          base: "sm",
          md: "md",
        }}
        lineHeight={1.7}
      >
        I build scalable cloud-native applications using React, Node.js,
        Docker, Kubernetes and AWS with a focus on performance, security and
        exceptional user experience.
      </Text>

      <HStack
        gap={3}
        flexWrap="wrap"
      >
        <Button
          size="md"
          color="white"
          bg={`linear-gradient(135deg, ${colors.primary}, ${colors.accent})`}
          px={6}
          borderRadius="xl"
          fontWeight="600"
          transition="all .3s ease"
          _hover={{
            transform: "translateY(-3px)",
            boxShadow: "0 12px 30px rgba(37,99,235,.35)",
          }}
        >
          <HStack gap={2}>
            <Text fontSize="sm">Explore Projects</Text>
            <FiArrowRight />
          </HStack>
        </Button>

        <Button
          size="md"
          variant="outline"
          color={colors.text}
          borderColor={colors.border}
          bg="rgba(255,255,255,.02)"
          backdropFilter="blur(12px)"
          px={6}
          borderRadius="xl"
          transition="all .3s ease"
          _hover={{
            bg: "rgba(37,99,235,.12)",
            borderColor: colors.primary,
            transform: "translateY(-3px)",
          }}
        >
          <HStack gap={2}>
            <FiDownload />
            <Text fontSize="sm">Download Resume</Text>
          </HStack>
        </Button>
      </HStack>
    </VStack>
  );
};

export default HeroContent;