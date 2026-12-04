import { useCallback, type RefObject } from "react";
import { useNavigate } from "react-router-dom";

export function useScroll() {
  const navigate = useNavigate();

  const scrollToElement = useCallback((ref: RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [navigate]);

  return { scrollToElement };
}