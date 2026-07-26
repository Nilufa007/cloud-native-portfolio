import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import PageContainer from "../../../components/layout/PageContainer";

import { colors } from "../../../theme/colors";
import { sectionBackgrounds } from "../../../theme/sectionBackgrounds";
import { sectionSpacing } from "../../../theme/spacing";

import SkillsCard from "./SkillsCard";
import { skills } from "./SkillsData";

const Skills = () => {
  return (
    <Box
      id="skills"
      position="relative"
      py={sectionSpacing}
      bg={sectionBackgrounds.skills}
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
        opacity={0.05}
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

      {/* Background Grid */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.01}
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
              My Skills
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
              Technologies I Work With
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
              I build modern cloud-native applications using frontend,
              backend, cloud, DevOps, and database technologies.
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
              md: 2,
              lg: 3,
            }}
            gap={{
              base: 5,
              lg: 6,
            }}
          >
            {skills.map((skill) => (
              <SkillsCard
                key={skill.title}
                title={skill.title}
                icon={skill.icon}
                items={skill.items}
              />
            ))}
          </SimpleGrid>
        </Box>
      </PageContainer>
    </Box>
  );
};

export default Skills;