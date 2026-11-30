import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import CustomCursor from "../Components/CustomCursor";
import ThreeSmokeBackground from "../Components/ThreeSmokeBackground";
import WhatsAppButton from "../Components/WhatsAppButton";

gsap.registerPlugin(ScrollTrigger);

const Main = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#030614] text-[var(--text-primary)] relative">
      {/* Infinite Three.js Midnight Blue & Violet Smoke WebGL Background */}
      <ThreeSmokeBackground />

      {/* Subtle 4% Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      <CustomCursor />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Main;
