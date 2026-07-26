import { Box, Grid, GridItem } from "@chakra-ui/react";

import HeroContent from "./HeroContent";
import HeroProfileCard from "./HeroProfileCard";

import { colors } from "../../theme/colors";
import { sectionBackgrounds } from "../../theme/sectionBackgrounds";
import PageContainer from "../../components/layout/PageContainer";

const Hero = () => {
  return (
    <Box
      id="hero"
      position="relative"
      overflow="hidden"
      bg={sectionBackgrounds.hero}
    >
      {/* Background Grid */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.04}
        backgroundImage={`
          linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
        `}
        backgroundSize="50px 50px"
        pointerEvents="none"
      />

      {/* Radial Highlight */}
      <Box
        position="absolute"
        inset={0}
        bg={`
          radial-gradient(
            circle at 75% 40%,
            rgba(37,99,235,.16),
            transparent 45%
          )
        `}
        pointerEvents="none"
      />

      {/* Left Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="-180px"
        w="450px"
        h="450px"
        bg={colors.primary}
        opacity={0.18}
        filter="blur(220px)"
        borderRadius="full"
      />

      {/* Right Glow */}
      <Box
        position="absolute"
        bottom="-180px"
        right="-180px"
        w="450px"
        h="450px"
        bg={colors.accent}
        opacity={0.16}
        filter="blur(220px)"
        borderRadius="full"
      />

      <PageContainer>
        <Box
          position="relative"
          zIndex={1}
          pt={{
            base: "100px",
            md: "110px",
            lg: "80px",
          }}
          pb={{
            base: "60px",
            lg: "40px",
          }}
        >
          <Grid
            templateColumns={{
              base: "1fr",
              lg: "1.1fr 0.9fr",
            }}
            gap={{
              base: 12,
              lg: 20,
              xl: 24,
            }}
            alignItems="center"
            minH="calc(100vh - 80px)"
          >
            <GridItem>
              <HeroContent />
            </GridItem>

            <GridItem
              display="flex"
              justifyContent="center"
            >
              <HeroProfileCard />
            </GridItem>
          </Grid>
        </Box>
      </PageContainer>
    </Box>
  );
};

export default Hero;