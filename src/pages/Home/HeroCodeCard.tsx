import { Box, Text, VStack } from "@chakra-ui/react";

const HeroCodeCard = () => {
  return (
    <Box
      bg="gray.900"
      border="1px solid"
      borderColor="whiteAlpha.200"
      borderRadius="2xl"
      p={6}
      w="100%"
      maxW="450px"
      boxShadow="2xl"
    >
      <VStack align="flex-start" gap={3}>
        <Text color="green.300">$ npm run dev</Text>
        <Text color="cyan.300">✔ Server running...</Text>
        <Text color="orange.300">Docker</Text>
        <Text color="purple.300">Kubernetes</Text>
        <Text color="yellow.300">AWS</Text>
        <Text color="blue.300">React + Node.js + MongoDB</Text>
      </VStack>
    </Box>
  );
};

export default HeroCodeCard;