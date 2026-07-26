import {
  Box,
  Circle,
  Flex,
  HStack,
  Icon,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  FiCloud,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

import { colors } from "../../theme/colors";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: FiGithub,
    href: "https://github.com/Nilufa007",
    label: "GitHub",
  },
  {
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/nilufatech/",
    label: "LinkedIn",
  },
  {
    icon: FiMail,
    href: "mailto:mstnilufayeasmin03@gmail.com",
    label: "Email",
  },
];

const Footer = () => {
  return (
    <Box
      as="footer"
      bg={colors.background}
      position="relative"
      overflow="hidden"
      pt={{ base: 8, md: 10 }}
      pb={{ base: 6, md: 8 }}
    >
      {/* Background Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="50%"
        transform="translateX(-50%)"
        w="420px"
        h="420px"
        bg={colors.accent}
        opacity={0.05}
        filter="blur(180px)"
        borderRadius="full"
        pointerEvents="none"
      />

      <VStack
        gap={8}
        position="relative"
        zIndex={1}
      >
        {/* Logo */}
        <Flex
          align="center"
          gap={2}
        >
          <Icon
            as={FiCloud}
            boxSize={5}
            color={colors.accent}
          />

          <Text
            color={colors.text}
            fontWeight="800"
            letterSpacing="-0.02em"
            fontSize={{
              base: "2xl",
              md: "3xl",
            }}
          >
            Nilufa
            <Box
              as="span"
              color={colors.accent}
            >
              .
            </Box>
          </Text>
        </Flex>

        {/* Navigation */}
        <HStack
          gap={{ base: 4, md: 8 }}
          justify="center"
          flexWrap="wrap"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              color={colors.muted}
              fontWeight="500"
              transition="all .25s ease"
              _hover={{
                textDecoration: "none",
                color: colors.accent,
                transform: "translateY(-1px)",
              }}
            >
              {item.label}
            </Link>
          ))}
        </HStack>

        {/* Social Links */}
        <HStack gap={5}>
          {socialLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              _hover={{
                textDecoration: "none",
              }}
            >
              <Circle
                size="42px"
                bg="rgba(255,255,255,.04)"
                border="1px solid"
                borderColor={colors.border}
                transition="all .25s ease"
                _hover={{
                  bg: "rgba(34,211,238,.12)",
                  borderColor: colors.accent,
                  color: colors.accent,
                  transform: "translateY(-3px)",
                  boxShadow:
                    "0 10px 24px rgba(34,211,238,.12)",
                }}
              >
                <Icon
                  as={item.icon}
                  boxSize={5}
                />
              </Circle>
            </Link>
          ))}
        </HStack>

        {/* Divider */}
        <Box
          w="100%"
          maxW="900px"
          h="1px"
          bg="linear-gradient(90deg, transparent, rgba(34,211,238,.20), transparent)"
        />

        {/* Bottom */}
        <VStack gap={1}>
          <Text
            color={colors.text}
            fontSize="sm"
            fontWeight="600"
          >
            © {new Date().getFullYear()} Nilufa Yeasmin
          </Text>

          <Text
            color={colors.muted}
            fontSize="xs"
            textAlign="center"
          >
            Cloud Native Engineer • MERN Stack Developer
          </Text>
        </VStack>
      </VStack>
    </Box>
  );
};

export default Footer;