import { Box, Image } from "@chakra-ui/react";
import {
  FaAws,
  FaDocker,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiKubernetes, SiMongodb } from "react-icons/si";
import { motion } from "framer-motion";

import profile from "../../assets/images/profile.jpg";
import { colors } from "../../theme/colors";

const MotionBox = motion(Box);

type FloatingIconProps = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  color: string;
  delay?: number;
  children: React.ReactNode;
};

const FloatingIcon = ({
  top,
  bottom,
  left,
  right,
  color,
  delay = 0,
  children,
}: FloatingIconProps) => (
  <MotionBox
    position="absolute"
    top={top}
    bottom={bottom}
    left={left}
    right={right}
    w="58px"
    h="58px"
    display="flex"
    alignItems="center"
    justifyContent="center"
    borderRadius="full"
    bg="rgba(11,18,32,.72)"
    backdropFilter="blur(18px)"
    border="1px solid rgba(255,255,255,.08)"
    boxShadow="0 10px 30px rgba(0,0,0,.30)"
    color={color}
    fontSize="28px"
    zIndex={3}
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
      delay,
    }}
    whileHover={{
      scale: 1.15,
      boxShadow: "0 0 30px rgba(59,130,246,.45)",
    }}
  >
    {children}
  </MotionBox>
);

const HeroProfileCard = () => {
  return (
    <MotionBox
      position="relative"
      display="flex"
      justifyContent="center"
      alignItems="center"
      w={{ base: "340px", md: "500px" }}
      h={{ base: "340px", md: "500px" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      whileHover={{ y: -6 }}
    >
      {/* Blue Glow */}
      <Box
        position="absolute"
        w="380px"
        h="380px"
        borderRadius="full"
        bg={colors.primary}
        opacity={0.35}
        filter="blur(100px)"
      />

      {/* Cyan Glow */}
      <Box
        position="absolute"
        w="260px"
        h="260px"
        borderRadius="full"
        bg={colors.accent}
        opacity={0.2}
        filter="blur(80px)"
      />

      {/* Abstract Shape */}
      <MotionBox
        position="absolute"
        w="360px"
        h="360px"
        bg={`linear-gradient(135deg, ${colors.primary}, ${colors.accent})`}
        opacity={0.12}
        borderRadius="30% 70% 60% 40% / 40% 30% 70% 60%"
        animate={{
          rotate: [-18, -12, -18],
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Icons */}
      <FloatingIcon top="4%" left="50%" color="#FF9900" delay={0}>
        <FaAws />
      </FloatingIcon>

      <FloatingIcon top="22%" left="2%" color="#2496ED" delay={0.6}>
        <FaDocker />
      </FloatingIcon>

      <FloatingIcon top="20%" right="2%" color="#61DAFB" delay={1.2}>
        <FaReact />
      </FloatingIcon>

      <FloatingIcon bottom="18%" left="4%" color="#326CE5" delay={1.8}>
        <SiKubernetes />
      </FloatingIcon>

      <FloatingIcon bottom="18%" right="4%" color="#68A063" delay={2.4}>
        <FaNodeJs />
      </FloatingIcon>

      <FloatingIcon bottom="0" left="50%" color="#47A248" delay={3}>
        <SiMongodb />
      </FloatingIcon>

      {/* Profile Ring */}
      <Box
        p="6px"
        borderRadius="full"
        bg={`linear-gradient(135deg, ${colors.primary}, ${colors.accent})`}
        boxShadow="0 0 60px rgba(34,211,238,.35)"
        zIndex={2}
      >
        <Box
          p="8px"
          borderRadius="full"
          bg="rgba(11,18,32,.75)"
          backdropFilter="blur(14px)"
        >
          <Image
            src={profile}
            alt="Most Nilufa Yeasmin"
            w={{ base: "260px", md: "350px" }}
            h={{ base: "260px", md: "350px" }}
            objectFit="cover"
            borderRadius="full"
          />
        </Box>
      </Box>
    </MotionBox>
  );
};

export default HeroProfileCard;