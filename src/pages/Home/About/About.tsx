import { Box, Grid, GridItem } from "@chakra-ui/react";

import PageContainer from "../../../components/layout/PageContainer";

import { colors } from "../../../theme/colors";
import { sectionBackgrounds } from "../../../theme/sectionBackgrounds";
import { sectionSpacing } from "../../../theme/spacing";

import AboutContent from "./AboutContent";
import AboutInfoCard from "./AboutInfoCard";

const About = () => {
  return (
    <Box
      id="about"
      position="relative"
      py={sectionSpacing}
      bg={sectionBackgrounds.about}
      overflow="hidden"
    >
      {/* Left Glow */}
      <Box
        position="absolute"
        top="-180px"
        left="-180px"
        w="420px"
        h="420px"
        bg={colors.primary}
        opacity={0.08}
        filter="blur(160px)"
        borderRadius="full"
      />

      {/* Right Glow */}
      <Box
        position="absolute"
        bottom="-180px"
        right="-180px"
        w="420px"
        h="420px"
        bg={colors.accent}
        opacity={0.12}
        filter="blur(160px)"
        borderRadius="full"
      />

      {/* Background Grid */}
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
          <Grid
            templateColumns={{
              base: "1fr",
              lg: "1.1fr 0.9fr",
            }}
            gap={{
              base: 10,
              lg: 14,
            }}
            alignItems="center"
          >
            <GridItem>
              <AboutContent />
            </GridItem>

            <GridItem
              display="flex"
              justifyContent="center"
            >
              <AboutInfoCard />
            </GridItem>
          </Grid>
        </Box>
      </PageContainer>
    </Box>
  );
};

export default About;