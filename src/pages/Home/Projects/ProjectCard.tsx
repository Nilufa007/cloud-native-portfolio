import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Image,
  Link,
  Text,
  Wrap,
  WrapItem,
  VStack,
} from "@chakra-ui/react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

import { colors } from "../../../theme/colors";
import { tokens } from "../../../theme/designTokens";
import type { Project } from "./projectData";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Box
      overflow="hidden"
      borderRadius={tokens.radius.card}
      bg={tokens.glass.background}
      border="1px solid"
      borderColor={tokens.glass.border}
      backdropFilter={`blur(${tokens.glass.blur})`}
      boxShadow={tokens.shadow.card}
      transition={tokens.transition.default}
      _hover={{
        transform: "translateY(-6px)",
        borderColor: colors.primary,
        boxShadow: tokens.shadow.glow,
      }}
    >
      <Box overflow="hidden">
       <Image
        src={project.image}
        alt={project.title}
        w="100%"
        h="320px"
        objectFit="cover"
        objectPosition="center"
        borderTopRadius={tokens.radius.card}
        />
      </Box>

      <VStack
        align="stretch"
        p={5}
        gap={4}
      >
        <HStack justify="space-between">
          {project.featured ? (
            <Badge
              colorPalette="blue"
              px={2.5}
              py={1}
              borderRadius="full"
              fontSize="xs"
            >
              Featured
            </Badge>
          ) : (
            <Box />
          )}

          <Badge
            colorPalette={
              project.status === "Completed"
                ? "green"
                : "orange"
            }
            px={2.5}
            py={1}
            borderRadius="full"
            fontSize="xs"
          >
            {project.status}
          </Badge>
        </HStack>

        <Heading
          color={colors.text}
          fontSize="xl"
          fontWeight="700"
          lineHeight={1.2}
        >
          {project.title}
        </Heading>

        <Text
          color={colors.muted}
          fontSize="sm"
          lineHeight={1.7}
        >
          {project.description}
        </Text>

        <Wrap gap={2}>
          {project.technologies.map((tech) => (
            <WrapItem key={tech}>
              <Box
                px={3}
                py={1}
                borderRadius="full"
                bg="rgba(37,99,235,.10)"
                border="1px solid rgba(37,99,235,.20)"
                transition={tokens.transition.fast}
                _hover={{
                  bg: "rgba(37,99,235,.18)",
                  borderColor: colors.primary,
                }}
              >
                <Text
                  color={colors.text}
                  fontSize="xs"
                  fontWeight="600"
                >
                  {tech}
                </Text>
              </Box>
            </WrapItem>
          ))}
        </Wrap>

        <HStack pt={1}>
          <Button
            asChild
            flex={1}
            size="sm"
            colorPalette="blue"
          >
            <Link
              href={project.github}
              target="_blank"
            >
              <FiGithub />
              GitHub
            </Link>
          </Button>

          <Button
            asChild
            flex={1}
            size="sm"
            variant="outline"
          >
            <Link
              href={project.live}
              target="_blank"
            >
              <FiExternalLink />
              Live Demo
            </Link>
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default ProjectCard;