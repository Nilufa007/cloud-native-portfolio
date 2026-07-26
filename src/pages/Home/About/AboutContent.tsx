import {
  Heading,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";

import { colors } from "../../../theme/colors";
import AboutStats from "./AboutStats";

const AboutContent = () => {
  return (
    <VStack
      align="flex-start"
      gap={5}
      maxW="600px"
    >
      <Text
        color={colors.accent}
        fontWeight="700"
        fontSize="sm"
        letterSpacing="0.18em"
      >
        ABOUT ME
      </Text>

      <Heading
        color={colors.text}
        fontWeight="800"
        lineHeight={1.05}
        letterSpacing="-0.03em"
        fontSize={{
          base: "3xl",
          md: "4xl",
        }}
      >
        Passionate Cloud Native Engineer
      </Heading>

      {/* Description */}
      <VStack
        align="flex-start"
        gap={4}
        maxW="560px"
      >
        <Text
          color={colors.muted}
          fontSize={{
            base: "sm",
            md: "md",
          }}
          lineHeight={1.7}
        >
          I enjoy building secure, scalable cloud-native applications using
          React, Node.js, Docker, Kubernetes, and AWS.
        </Text>

        <Text
          color={colors.muted}
          fontSize={{
            base: "sm",
            md: "md",
          }}
          lineHeight={1.7}
        >
          My focus is writing clean, maintainable code while continuously
          learning cloud technologies, DevOps practices, and modern software
          architecture.
        </Text>
      </VStack>

      <Separator opacity={0.25} />

      <AboutStats />
    </VStack>
  );
};

export default AboutContent;