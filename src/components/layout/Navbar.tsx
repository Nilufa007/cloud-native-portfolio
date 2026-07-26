import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  Link,
  Text,
} from "@chakra-ui/react";
import { FiCloud, FiDownload } from "react-icons/fi";

import { colors } from "../../theme/colors";
import PageContainer from "../layout/PageContainer";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      as="header"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg={isScrolled ? "rgba(3,7,18,0.88)" : "rgba(3,7,18,0.25)"}
      backdropFilter="blur(18px)"
      borderBottom="1px solid"
      borderColor={
        isScrolled
          ? "rgba(255,255,255,0.08)"
          : "transparent"
      }
      boxShadow={
        isScrolled
          ? "0 10px 30px rgba(0,0,0,.25)"
          : "none"
      }
      transition="all .35s ease"
    >
      <PageContainer>
        <Flex
          h="72px"
          align="center"
          justify="space-between"
        >
          {/* Logo */}
          <Link
            href="#hero"
            _hover={{ textDecoration: "none" }}
            _focus={{ boxShadow: "none" }}
          >
            <Flex
              align="center"
              gap={2}
              cursor="pointer"
              transition="all .3s ease"
              _hover={{
                transform: "translateY(-2px)",
              }}
            >
              <FiCloud
                size={18}
                color={colors.accent}
              />

              <Text
                fontSize="2xl"
                fontWeight="800"
                color={colors.text}
                letterSpacing="-0.8px"
                lineHeight="1"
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
          </Link>

          {/* Navigation */}
          <HStack
            gap={8}
            display={{
              base: "none",
              md: "flex",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                position="relative"
                color={colors.muted}
                fontWeight="600"
                transition="all .3s ease"
                _after={{
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: "-6px",
                  width: "0%",
                  height: "2px",
                  borderRadius: "999px",
                  bg: colors.accent,
                  transition: "width .3s ease",
                }}
                _hover={{
                  color: colors.text,
                  textDecoration: "none",
                  _after: {
                    width: "100%",
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </HStack>

          {/* Resume */}
          <Link
            href="/resume.pdf"
            target="_blank"
            _hover={{ textDecoration: "none" }}
          >
            <Button
              display={{
                base: "none",
                md: "inline-flex",
              }}
              h="46px"
              px={7}
              rounded="full"
              color="white"
              fontWeight="700"
              bg={`linear-gradient(90deg, ${colors.primary}, ${colors.accent})`}
              transition="all .3s ease"
              _hover={{
                transform: "translateY(-2px)",
                boxShadow:
                  "0 0 30px rgba(34,211,238,.35)",
              }}
            >
              <Flex align="center" gap={2}>
                <FiDownload />
                Resume
              </Flex>
            </Button>
          </Link>
        </Flex>
      </PageContainer>
    </Box>
  );
};

export default Navbar;