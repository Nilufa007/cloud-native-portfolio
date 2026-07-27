import {
  Badge,
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Icon,
  Input,
  Link,
  Text,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import {
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
} from "react-icons/fi";

import PageContainer from "../layout/PageContainer";
import { colors } from "../../theme/colors";
import { sectionBackgrounds } from "../../theme/sectionBackgrounds";
import { sectionSpacing } from "../../theme/spacing";

const inputStyles = {
  px: 5,
  py: 3,
  bg: "rgba(255,255,255,.03)",
  border: "1px solid",
  borderColor: colors.border,
  color: colors.text,

  _placeholder: {
    color: colors.muted,
  },

  _hover: {
    borderColor: colors.accent,
  },

  _focusVisible: {
    borderColor: colors.accent,
    boxShadow: "0 0 0 2px rgba(34,211,238,.20)",
  },
};

const contacts = [
  {
    icon: FiMail,
    title: "Email",
    value: "mstnilufayeasmin03@gmail.com",
    href: "mailto:mstnilufayeasmin03@gmail.com",
  },
  {
    icon: FiGithub,
    title: "GitHub",
    value: "github.com/mostnilufa",
    href: "https://github.com/mostnilufa",
  },
  {
    icon: FiLinkedin,
    title: "LinkedIn",
    value: "linkedin.com/in/mostnilufa",
    href: "https://www.linkedin.com/in/mostnilufa",
  },
];

const availability = [
  "Full-Time Opportunities",
  "Freelance Projects",
  "Remote Collaboration",
  "Cloud Native Development",
];

const Contact = () => {
  return (
    <Box
      id="contact"
      py={sectionSpacing}
      bg={sectionBackgrounds.contact ?? colors.background}
      position="relative"
      overflow="hidden"
    >
      {/* Background Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="-180px"
        w="380px"
        h="380px"
        bg={colors.primary}
        opacity={0.035}
        filter="blur(150px)"
        rounded="full"
      />

      <Box
        position="absolute"
        bottom="-180px"
        right="-180px"
        w="380px"
        h="380px"
        bg={colors.accent}
        opacity={0.05}
        filter="blur(150px)"
        rounded="full"
      />

      <PageContainer>
        <Flex
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 10, lg: 12 }}
          align="center"
          position="relative"
          zIndex={1}
        >
          {/* Left */}
          <VStack
            flex={1}
            align="flex-start"
            gap={5}
          >
            <Text
              color={colors.accent}
              fontWeight="700"
              fontSize="sm"
              textTransform="uppercase"
              letterSpacing="0.18em"
            >
              CONTACT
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
              Let's Connect
            </Heading>

            <Badge
              px={3}
              py={1}
              rounded="full"
              bg="rgba(34,211,238,.12)"
              color={colors.accent}
              border="1px solid"
              borderColor="rgba(34,211,238,.25)"
              fontSize="xs"
              fontWeight="600"
            >
              Available for Opportunities
            </Badge>

            <Box
              w="72px"
              h="3px"
              borderRadius="full"
              bg={`linear-gradient(90deg, ${colors.primary}, ${colors.accent})`}
            />

            <Text
              color={colors.muted}
              fontSize={{
                base: "sm",
                md: "md",
              }}
              lineHeight={1.7}
              maxW="600px"
            >
              I'm open to full-time opportunities, freelance projects,
              and cloud-native development roles. Whether you're
              building modern web applications, e-commerce platforms,
              or scalable cloud-native solutions, I'd be happy to
              collaborate.
            </Text>

            <VStack
              align="flex-start"
              gap={3}
            >
              {availability.map((item) => (
                <HStack
                  key={item}
                  gap={2}
                >
                  <Icon
                    as={FiCheck}
                    color={colors.accent}
                    boxSize={4}
                  />

                  <Text
                    color={colors.text}
                    fontSize="sm"
                    fontWeight="500"
                  >
                    {item}
                  </Text>
                </HStack>
              ))}
            </VStack>

            <Box
              w="100%"
              h="1px"
              bg={`linear-gradient(90deg, ${colors.accent}, rgba(34,211,238,.08), transparent)`}
            />

            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(3,1fr)",
              }}
              gap={4}
              w="100%"
            >
              {contacts.map((item) => (
                <Link
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                _hover={{ textDecoration: "none" }}
                >
                  <Box
                    p={4}
                    h="100%"
                    bg="rgba(255,255,255,.03)"
                    border="1px solid"
                    borderColor={colors.border}
                    rounded="xl"
                    transition="all .25s ease"
                    _hover={{
                      transform: "translateY(-4px)",
                      borderColor: colors.accent,
                      bg: "rgba(34,211,238,.05)",
                      boxShadow:
                        "0 12px 28px rgba(34,211,238,.08)",
                    }}
                  >
                    <Icon
                      as={item.icon}
                      boxSize={5}
                      color={colors.accent}
                      mb={3}
                    />

                    <Text
                      color={colors.text}
                      fontWeight="700"
                    >
                      {item.title}
                    </Text>

                    <Text
                      mt={1}
                      color={colors.muted}
                      fontSize="sm"
                    >
                      {item.value}
                    </Text>
                  </Box>
                </Link>
              ))}
            </Grid>
          </VStack>

          {/* Contact Form */}
          <Box
            flex={1}
            maxW="580px"
            w="100%"
            bg="rgba(11,18,32,.75)"
            backdropFilter="blur(18px)"
            border="1px solid"
            borderColor={colors.border}
            rounded="2xl"
            px={{
              base: 5,
              md: 6,
            }}
            py={{
              base: 5,
              md: 6,
            }}
            transition="all .3s ease"
            _hover={{
              borderColor: colors.accent,
            }}
          >
            <VStack
              gap={4}
              align="stretch"
            >
              <Input
                {...inputStyles}
                h="48px"
                placeholder="Your Name"
              />

              <Input
                {...inputStyles}
                 h="48px"
                placeholder="Email Address"
                type="email"
              />

              <Input
                {...inputStyles}
                 h="48px"
                placeholder="Subject"
              />

              <Textarea
                {...inputStyles}
                minH="140px"
                placeholder="Tell me about your project..."
                resize="vertical"
              />

                <Button
                w="full"
                size="md"
                bg={colors.primary}
                color="white"
                fontWeight="700"
                transition="all .25s ease"
                _hover={{
                    bg: colors.accent,
                    color: colors.background,
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 28px rgba(34,211,238,.20)",
                }}
                >
                <HStack gap={2}>
                    <Text>Send Message</Text>
                    <Icon as={FiSend} boxSize={4} />
                </HStack>
                </Button>

              <Text
                textAlign="center"
                color={colors.muted}
                fontSize="sm"
              >
                Usually replies within <strong>24 hours</strong>.
              </Text>
            </VStack>
          </Box>
        </Flex>
      </PageContainer>
    </Box>
  );
};

export default Contact;