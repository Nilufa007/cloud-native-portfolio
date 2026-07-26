import { Box, Heading, Text, VStack } from "@chakra-ui/react";

import PageContainer from "../layout/PageContainer";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "./experienceData";

import { colors } from "../../theme/colors";
import { sectionBackgrounds } from "../../theme/sectionBackgrounds";
import { sectionSpacing } from "../../theme/spacing";

const Experience = () => {
  return (
    <Box
      id="experience"
      py={sectionSpacing}
      bg={sectionBackgrounds.experience}
      position="relative"
      overflow="hidden"
    >
      {/* Left Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="-180px"
        w="380px"
        h="380px"
        bg={colors.primary}
        opacity={0.04}
        filter="blur(150px)"
        borderRadius="full"
      />

      {/* Right Glow */}
      <Box
        position="absolute"
        bottom="-180px"
        right="-180px"
        w="380px"
        h="380px"
        bg={colors.accent}
        opacity={0.06}
        filter="blur(150px)"
        borderRadius="full"
      />

      <PageContainer>
        <VStack
          align="stretch"
          gap={{ base: 8, md: 10 }}
          position="relative"
          zIndex={1}
        >
          {/* Section Header */}
          <Box textAlign="center">
            <Text
              color={colors.accent}
              fontWeight="700"
              fontSize="sm"
              textTransform="uppercase"
              letterSpacing="0.18em"
              mb={2}
            >
              EXPERIENCE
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
              mb={3}
            >
              Professional Experience
            </Heading>

            <Text
              maxW="640px"
              mx="auto"
              color={colors.muted}
              fontSize={{
                base: "sm",
                md: "md",
              }}
              lineHeight={1.7}
            >
              Professional experience in quality assurance, Shopify, and
              WordPress development with a strong foundation in responsive web
              applications, debugging, testing, and e-commerce solutions.
              Currently expanding expertise in cloud-native development,
              DevOps, Docker, Kubernetes, and AWS.
            </Text>

            {/* Divider */}
            <Box
              mt={6}
              mx="auto"
              w="72px"
              h="3px"
              borderRadius="full"
              bg={`linear-gradient(90deg, ${colors.primary}, ${colors.accent})`}
            />
          </Box>

          {/* Timeline */}
          <VStack
            align="stretch"
            gap={6}
            position="relative"
          >
            {/* Timeline Line */}
            <Box
              position="absolute"
              left={{ base: "10px", md: "16px" }}
              top="0"
              bottom="0"
              w="2px"
              bg="rgba(34,211,238,.12)"
            />

            {experiences.map((experience) => (
              <Box
                key={experience.id}
                position="relative"
                pl={{ base: 8, md: 12 }}
              >
                {/* Timeline Dot */}
                <Box
                  position="absolute"
                  left={{ base: "4px", md: "9px" }}
                  top="32px"
                  w="12px"
                  h="12px"
                  borderRadius="full"
                  bg={
                    experience.current
                      ? colors.accent
                      : colors.primary
                  }
                  border="3px solid"
                  borderColor={colors.background}
                  boxShadow="0 0 0 4px rgba(34,211,238,.10)"
                />

                <ExperienceCard experience={experience} />
              </Box>
            ))}
          </VStack>
        </VStack>
      </PageContainer>
    </Box>
  );
};

export default Experience;