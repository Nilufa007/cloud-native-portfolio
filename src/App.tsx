import { Box, Heading, Text } from "@chakra-ui/react";

function App() {
  return (
    <Box
      minH="100vh"
      bg="gray.950"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
    >
      <Heading color="white" mb={4}>
        Cloud Native Portfolio
      </Heading>

      <Text color="gray.300">
        Built with React + TypeScript + Chakra UI 🚀
      </Text>
    </Box>
  );
}

export default App;