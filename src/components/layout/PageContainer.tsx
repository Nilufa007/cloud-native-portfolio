import { Container } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

const PageContainer = ({ children }: PageContainerProps) => {
  return (
    <Container
      maxW="1400px"
      mx="auto"
      px={{
        base: 6,
        md: 10,
        lg: 20,
        xl: 24,
      }}
      position="relative"
    >
      {children}
    </Container>
  );
};

export default PageContainer;