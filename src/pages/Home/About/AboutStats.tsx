import { Box, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { colors } from "../../../theme/colors";

const stats = [
  {
    value: "10+",
    label: "Projects",
  },
  {
    value: "15+",
    label: "Technologies",
  },
  {
    value: "100%",
    label: "Passion",
  },
  {
    value: "Open",
    label: "To Work",
  },
];

const AboutStats = () => {
  return (
    <SimpleGrid
      columns={{ base: 2, md: 4 }}
      gap={5}
      w="100%"
      mt={8}
    >
      {stats.map((stat) => (
        <Box
          key={stat.label}
          p={5}
          borderRadius="2xl"
          bg="rgba(255,255,255,.03)"
          border="1px solid rgba(255,255,255,.08)"
          backdropFilter="blur(12px)"
          transition=".3s"
          _hover={{
            transform: "translateY(-6px)",
            borderColor: colors.primary,
            boxShadow: "0 20px 40px rgba(37,99,235,.18)",
          }}
        >
          <VStack gap={1}>
            <Text
              fontSize="3xl"
              fontWeight="800"
              color={colors.accent}
            >
              {stat.value}
            </Text>

            <Text
              color={colors.muted}
              textAlign="center"
              fontSize="sm"
            >
              {stat.label}
            </Text>
          </VStack>
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default AboutStats;