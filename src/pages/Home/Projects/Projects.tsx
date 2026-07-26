import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import PageContainer from "../../../components/layout/PageContainer";

import { colors } from "../../../theme/colors";
import { sectionSpacing } from "../../../theme/spacing";

import { projects } from "./projectData";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <Box
      id="projects"
      position="relative"
      py={sectionSpacing}
      overflow="hidden"
      bg={`
        radial-gradient(circle at top left, rgba(37,99,235,0.08), transparent 35%),
        radial-gradient(circle at bottom right, rgba(34,211,238,0.06), transparent 35%),
        linear-gradient(180deg, #030712 0%, #07111F 50%, #030712 100%)
      `}
    >
      {/* Left Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="-180px"
        w="380px"
        h="380px"
        bg={colors.primary}
        opacity={0.08}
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
        opacity={0.10}
        filter="blur(150px)"
        borderRadius="full"
      />

      {/* Grid */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.015}
        bgImage={`
          linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
        `}
        bgSize="56px 56px"
        pointerEvents="none"
      />

      <PageContainer>
        <Box
          position="relative"
          zIndex={1}
        >
          <VStack
            gap={3}
            mb={{ base: 8, md: 10 }}
          >
            <Text
              color={colors.accent}
              fontWeight="700"
              fontSize="sm"
              letterSpacing="0.18em"
              textTransform="uppercase"
            >
              Featured Projects
            </Text>

            <Heading
              color={colors.text}
              textAlign="center"
              fontWeight="800"
              lineHeight={1.05}
              letterSpacing="-0.03em"
              fontSize={{
                base: "3xl",
                md: "4xl",
              }}
            >
              Things I've Built
            </Heading>

            <Text
              color={colors.muted}
              textAlign="center"
              maxW="640px"
              fontSize={{
                base: "sm",
                md: "md",
              }}
              lineHeight={1.7}
            >
              A selection of projects demonstrating my experience with
              cloud-native architecture, full-stack development, and modern
              web technologies.
            </Text>

            <Box
              mt={1}
              w="72px"
              h="3px"
              borderRadius="full"
              bg={`linear-gradient(90deg, ${colors.primary}, ${colors.accent})`}
            />
          </VStack>

          <SimpleGrid
            columns={{
              base: 1,
              lg: 2,
            }}
            gap={{
              base: 5,
              lg: 6,
            }}
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </SimpleGrid>
        </Box>
      </PageContainer>
    </Box>
  );
};

export default Projects;