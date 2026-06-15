import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ACCENT = "#5E0ED7";
const EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = ["Roadmaps", "Interviews", "Resources", "Reviews"];

const STATS = [
  { value: "300", label: "ROADMAPS\nGENERATED" },
  { value: "200", label: "MOCK\nINTERVIEWS" },
  { value: "100", label: "CAREERS\nLAUNCHED" },
];

const HEADING_WORDS = ["Master", "Your", "Career"];

// nav elements fade down from the top, staggered
const fadeDown = {
  hidden: { opacity: 0, y: -20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: EASE },
  }),
};

// stats + bottom content fade up, staggered
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: EASE },
  }),
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const goPrimary = () => navigate(user ? "/roadmaps" : "/signup");
  const goNav = () => navigate(user ? "/roadmaps" : "/login");

  const Logo = () => (
    <div
      className="flex h-8 w-8 items-center justify-center rounded-full"
      style={{ border: `2px solid ${ACCENT}` }}
      aria-label="CareerCoach logo"
    >
      <span
        className="block h-[10px] w-[10px] rounded-full"
        style={{ backgroundColor: ACCENT }}
      />
    </div>
  );

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden text-black"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
      />

      {/* ===== NAV ===== */}
      <nav className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-8 md:px-12 md:pt-6">
        <motion.div variants={fadeDown} custom={0} initial="hidden" animate="show">
          <button onClick={() => navigate("/")} aria-label="Home">
            <Logo />
          </button>
        </motion.div>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link, i) => (
            <motion.button
              key={link}
              variants={fadeDown}
              custom={i + 1}
              initial="hidden"
              animate="show"
              onClick={goNav}
              className="text-sm font-semibold uppercase tracking-widest text-black transition-opacity hover:opacity-60"
            >
              {link}
            </motion.button>
          ))}
        </div>

        <motion.button
          variants={fadeDown}
          custom={5}
          initial="hidden"
          animate="show"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full bg-black"
        >
          <span className="h-0.5 w-4 bg-white" />
          <span className="h-0.5 w-4 bg-white" />
          <span className="h-0.5 w-4 bg-white" />
        </motion.button>
      </nav>

      {/* ===== STATS ROW ===== */}
      <div className="relative z-10 flex flex-1 items-center justify-end px-5 py-8 sm:px-8 md:px-12 md:py-0">
        <div className="flex gap-5 sm:gap-8 md:gap-10">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i + 2}
              initial="hidden"
              animate="show"
              className="text-right"
            >
              <div
                className="font-semibold leading-none"
                style={{ fontSize: "clamp(1.5rem, 5vw, 3.5rem)", fontWeight: 600 }}
              >
                <span style={{ color: ACCENT, fontSize: "0.5em" }}>+</span>
                <span className="text-black">{stat.value}</span>
              </div>
              <div className="mt-1 whitespace-pre-line text-[10px] font-semibold uppercase leading-tight tracking-widest text-black sm:text-xs md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== BOTTOM SECTION ===== */}
      <div className="relative z-10 flex flex-col gap-6 px-5 pb-8 sm:px-8 md:gap-12 md:px-12 md:pb-12">
        {/* Row A — tagline + CTA */}
        <div className="flex items-center justify-between gap-4">
          <motion.p
            variants={fadeUp}
            custom={5}
            initial="hidden"
            animate="show"
            className="max-w-[130px] text-[10px] font-semibold uppercase tracking-widest sm:max-w-[160px] sm:text-xs md:max-w-xs md:text-sm"
          >
            Guiding Bold
            <br />
            Developers Into
            <br />
            Their Dream Careers
          </motion.p>

          <motion.button
            variants={fadeUp}
            custom={6}
            initial="hidden"
            animate="show"
            onClick={goPrimary}
            className="flex items-center gap-1 whitespace-nowrap text-base font-semibold uppercase tracking-wide sm:text-xl md:text-2xl"
            style={{ color: ACCENT, fontWeight: 600 }}
          >
            Get Started
            <ArrowUpRight className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]" />
          </motion.button>
        </div>

        {/* Row B — description + main heading */}
        <div className="flex items-end justify-between gap-3 sm:gap-4">
          <motion.div
            variants={fadeUp}
            custom={7}
            initial="hidden"
            animate="show"
            className="w-[120px] shrink-0 sm:w-[180px] md:w-[280px]"
          >
            <p className="text-left text-[9px] font-semibold uppercase tracking-widest sm:text-xs md:text-right md:text-sm">
              AI-Crafted Roadmaps Built Around Elevating Your Skills Into Career
              Reality
            </p>
          </motion.div>

          <h1 className="text-right">
            {HEADING_WORDS.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block uppercase text-black"
                  style={{
                    fontSize: "clamp(2rem, 9vw, 9rem)",
                    lineHeight: 0.88,
                    fontWeight: 600,
                  }}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.4 + i * 0.14, duration: 0.7, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
      </div>

      {/* ===== MOBILE MENU OVERLAY ===== */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white px-5 py-5 sm:px-8">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-16 flex flex-col gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setMenuOpen(false);
                  goNav();
                }}
                className="text-left text-3xl font-semibold uppercase tracking-widest text-black"
              >
                {link}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setMenuOpen(false);
              goPrimary();
            }}
            className="mt-auto flex items-center gap-1 text-xl font-semibold uppercase tracking-wide"
            style={{ color: ACCENT }}
          >
            Get Started
            <ArrowUpRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
