import {
  Badge,
  Box,
  Flex,
  Heading,
  HStack,
  Link,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import {
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiExternalLink,
  FiMapPin,
} from "react-icons/fi";

import { colors } from "../../theme/colors";
import type { Experience } from "./experienceData";

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  return (
    <Box
      bg="rgba(11,18,32,.72)"
      backdropFilter="blur(16px)"
      border="1px solid"
      borderColor={colors.border}
      borderRadius="2xl"
      p={{ base: 5, md: 6 }}
      transition="all .3s ease"
      _hover={{
        transform: "translateY(-6px)",
        borderColor: colors.accent,
        boxShadow: "0 18px 40px rgba(34,211,238,.10)",
      }}
    >
      {/* Header */}
      <Flex
        justify="space-between"
        align={{ base: "flex-start", md: "center" }}
        direction={{ base: "column", md: "row" }}
        gap={3}
        mb={5}
      >
        <Box>
          <HStack gap={2} mb={2}>
            <FiBriefcase color={colors.accent} />

            <Heading
              color={colors.text}
              fontSize="xl"
              fontWeight="700"
              lineHeight={1.2}
            >
              {experience.role}
            </Heading>
          </HStack>

          <Text
            color={colors.accent}
            fontWeight="600"
            fontSize="sm"
            mb={2}
          >
            {experience.company} • {experience.employmentType}
          </Text>

          <HStack
            gap={4}
            color={colors.muted}
            flexWrap="wrap"
          >
            <HStack gap={1}>
              <FiMapPin />
              <Text fontSize="sm">
                {experience.location}
              </Text>
            </HStack>

            <HStack gap={1}>
              <FiCalendar />
              <Text fontSize="sm">
                {experience.duration}
              </Text>
            </HStack>
          </HStack>
        </Box>

        {experience.current && (
          <Badge
            px={3}
            py={1}
            rounded="full"
            fontSize="xs"
            bg="rgba(34,211,238,.12)"
            color={colors.accent}
            border="1px solid"
            borderColor="rgba(34,211,238,.25)"
          >
            Current
          </Badge>
        )}
      </Flex>

      {/* Technologies */}
      <Wrap gap={2} mb={6}>
        {experience.technologies.map((tech) => (
          <WrapItem key={tech}>
            <Badge
              px={3}
              py={1}
              rounded="full"
              bg="rgba(255,255,255,.04)"
              color={colors.accent}
              border="1px solid"
              borderColor="rgba(255,255,255,.08)"
              fontSize="xs"
              fontWeight="600"
              transition="all .2s ease"
              _hover={{
                bg: "rgba(37,99,235,.18)",
                borderColor: colors.primary,
                color: colors.accent,
              }}
            >
              {tech}
            </Badge>
          </WrapItem>
        ))}
      </Wrap>

      {/* Responsibilities */}
      <VStack
        align="stretch"
        gap={3}
      >
        {experience.responsibilities.map((item) => (
          <HStack
            key={item}
            align="flex-start"
            gap={3}
          >
            <Box mt="2px">
              <FiCheckCircle
                size={16}
                color={colors.accent}
              />
            </Box>

            <Text
              color={colors.muted}
              fontSize="sm"
              lineHeight={1.7}
            >
              {item}
            </Text>
          </HStack>
        ))}
      </VStack>

      {/* Featured Projects */}
      {experience.projects && experience.projects.length > 0 && (
        <Box mt={6}>
          <Heading
            color={colors.text}
            fontSize="md"
            fontWeight="700"
            mb={3}
          >
            Featured Projects
          </Heading>

          <VStack
            align="stretch"
            gap={2}
          >
            {experience.projects.map((project) => (
              <Link
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                _hover={{
                  textDecoration: "none",
                }}
              >
                <Flex
                  justify="space-between"
                  align="center"
                  p={3}
                  borderRadius="xl"
                  bg="rgba(255,255,255,.02)"
                  border="1px solid"
                  borderColor={colors.border}
                  transition="all .25s ease"
                  _hover={{
                    borderColor: colors.accent,
                    bg: "rgba(34,211,238,.05)",
                    transform: "translateX(4px)",
                    boxShadow: "0 8px 24px rgba(34,211,238,.08)",
                  }}
                >
                  <Text
                    color={colors.text}
                    fontSize="sm"
                    fontWeight="500"
                  >
                    {project.name}
                  </Text>

                  <FiExternalLink color={colors.accent} />
                </Flex>
              </Link>
            ))}
          </VStack>
        </Box>
      )}
    </Box>
  );
};

export default ExperienceCard;