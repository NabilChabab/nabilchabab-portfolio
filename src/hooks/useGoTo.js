import { scrollToSection } from "@/utils/scroll";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/** Go to a page ("/training") or scroll to a home section ("projects"). */
export const useGoTo = () => {
  const navigate = useNavigate();
  return useCallback(
    (id) => {
      if (id.startsWith("/")) navigate(id);
      else if (document.getElementById(id)) scrollToSection(id);
      else navigate(`/#${id}`);
    },
    [navigate],
  );
};
