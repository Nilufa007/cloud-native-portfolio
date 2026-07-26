import {
  Box,
  Heading,
  HStack,
  Icon,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import type { IconType } from "react-icons";

import { colors } from "../../../theme/colors";
import { tokens } from "../../../theme/designTokens";

interface SkillsCardProps {
  title: string;
  icon: IconType;
  items: string[];
}

const SkillsCard = ({ title, icon, items }: SkillsCardProps) => {
  return (
    <Box
      h="100%"
      p={6}
      borderRadius={tokens.radius.card}
      bg={tokens.glass.background}
      border="1px solid"
      borderColor={tokens.glass.border}
      backdropFilter={`blur(${tokens.glass.blur})`}
      overflow="hidden"
      position="relative"
      transition={tokens.transition.default}
      boxShadow={tokens.shadow.card}
      _hover={{
        transform: "translateY(-6px)",
        borderColor: colors.primary,
        boxShadow: tokens.shadow.glow,
      }}
    >
      {/* Top Accent */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        h="3px"
        bg={tokens.gradient.primary}
      />

      <HStack
        gap={3}
        mb={6}
        align="center"
      >
        <Box
          p={3}
          borderRadius="xl"
          bg="rgba(37,99,235,.12)"
          transition={tokens.transition.default}
          _hover={{
            transform: "rotate(6deg) scale(1.05)",
            bg: "rgba(37,99,235,.18)",
          }}
        >
          <Icon
            as={icon}
            boxSize={6}
            color={colors.accent}
          />
        </Box>

        <Heading
          color={colors.text}
          fontSize="lg"
          fontWeight="700"
          lineHeight={1.2}
        >
          {title}
        </Heading>
      </HStack>

      <Wrap gap={2}>
        {items.map((item) => (
          <WrapItem key={item}>
            <Box
              px={3}
              py={1.5}
              borderRadius={tokens.radius.badge}
              bg="rgba(255,255,255,.05)"
              border="1px solid"
              borderColor="whiteAlpha.200"
              transition={tokens.transition.fast}
              _hover={{
                transform: "translateY(-2px)",
                bg: colors.primary,
                borderColor: colors.primary,
                color: "white",
              }}
            >
              <Text
                fontSize="xs"
                fontWeight="600"
                color="inherit"
              >
                {item}
              </Text>
            </Box>
          </WrapItem>
        ))}
      </Wrap>
    </Box>
  );
};

export default SkillsCard;