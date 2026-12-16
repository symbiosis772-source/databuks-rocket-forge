import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSmoothMotion } from "@/components/motion/SmoothMotionProvider";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { scrollToTop } = useSmoothMotion();

  useEffect(() => {
    scrollToTop();
  }, [pathname, scrollToTop]);

  return null;
};

export default ScrollToTop;
