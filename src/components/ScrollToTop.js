import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles = {
  "/about": "About",
  "/project": "Projects",
  "/resume": "Resume",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const page = titles[pathname];
    document.title = `${page ? `${page} | ` : ""}Sid El Mrabet Malek Aya | Portfolio`;
  }, [pathname]);
  return null;
}

export default ScrollToTop;
