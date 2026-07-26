import {
  Box,
  Heading,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";

import { colors } from "../../../theme/colors";

const AboutInfoCard = () => {
  return (
    <Box
      w="100%"
      maxW="400px"
      p={6}
      borderRadius="2xl"
      bg="rgba(255,255,255,.03)"
      border="1px solid rgba(255,255,255,.08)"
      backdropFilter="blur(16px)"
      boxShadow="0 16px 40px rgba(0,0,0,.18)"
      transition="all .3s ease"
      _hover={{
        transform: "translateY(-6px)",
        borderColor: colors.primary,
        boxShadow: "0 20px 45px rgba(37,99,235,.12)",
      }}
    >
      <VStack
        align="flex-start"
        gap={4}
      >
        <Heading
          color={colors.text}
          fontSize="lg"
          fontWeight="700"
        >
          👩 Most Nilufa Yeasmin
        </Heading>

        <Separator opacity={0.25} />

        <Text
          color={colors.muted}
          fontSize="sm"
        >
          ☁ Cloud Native Engineer
        </Text>

        <Text
          color={colors.muted}
          fontSize="sm"
        >
          🎓 B.Sc. in Computer Science
        </Text>

        <Text
          color={colors.muted}
          fontSize="sm"
        >
          📍 Bangladesh
        </Text>

        <Text
          color={colors.muted}
          fontSize="sm"
        >
          💼 Open to Opportunities
        </Text>

        <Separator opacity={0.25} />

        <Text
          color={colors.accent}
          fontWeight="600"
          fontSize="sm"
        >
          Tech Focus
        </Text>

        <Text
          color={colors.muted}
          fontSize="sm"
          lineHeight={1.6}
        >
          React • Node.js • MongoDB • Docker • Kubernetes • AWS
        </Text>
      </VStack>
    </Box>
  );
};

export default AboutInfoCard;