// components/Navbar.jsx
import { useEffect } from "react";
import { gsap } from "gsap";

function Navbar() {
  useEffect(() => {
    const runAnim = () => {
      gsap.fromTo(
        ".navbar",
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );

      gsap.fromTo(
        ".navbar ul li",
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.4,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    };

    // run on mount
    runAnim();
    // re-run when hash changes (in-page navigation)
    window.addEventListener("hashchange", runAnim);
    return () => window.removeEventListener("hashchange", runAnim);
  }, []); 

  // Scroll background color change
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 50) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar fixed top-0 left-0 w-full px-10 py-4 flex justify-between items-center transition-all duration-300 z-50">
      <div className="logo text-2xl font-bold">Balaji</div>
      <ul className="flex gap-6 text-lg font-medium">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
