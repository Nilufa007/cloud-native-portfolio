import { useEffect, useState } from "react";
import { Circle, Icon } from "@chakra-ui/react";
import { FiArrowUp } from "react-icons/fi";

import { colors } from "../../theme/colors";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Circle
      as="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      position="fixed"
      right={{
        base: 6,
        md: 10,
        lg: "max(20px, calc((100vw - 1400px) / 2 + 60px))",
      }}
      bottom={{ base: 5, md: 8 }}
      size={{ base: "54px", md: "60px" }}
      bg={colors.primary}
      color="white"
      border="1px solid"
      borderColor="rgba(255,255,255,.08)"
      cursor="pointer"
      zIndex={999}
      opacity={visible ? 1 : 0}
      pointerEvents={visible ? "auto" : "none"}
      transform={visible ? "translateY(0)" : "translateY(20px)"}
      animation={visible ? "pulseGlow 2.8s infinite" : "none"}
      transition="all .35s ease"
      boxShadow="0 12px 35px rgba(0,0,0,.35)"
      _hover={{
        bg: colors.accent,
        color: colors.background,
        transform: "translateY(-6px)",
        boxShadow: "0 18px 40px rgba(34,211,238,.35)",
      }}
      _active={{
        transform: "scale(.96)",
      }}
    >
      <Icon
        as={FiArrowUp}
        boxSize={6}
        animation="floatArrow 1.8s ease-in-out infinite"
      />
    </Circle>
  );
};

export default BackToTop;