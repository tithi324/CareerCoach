import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const ACCENT = "#5E0ED7";

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
      />
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-[0_8px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-10"
      >
        <Link to="/" className="mb-8 flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ border: `2px solid ${ACCENT}` }}
          >
            <span
              className="block h-[10px] w-[10px] rounded-full"
              style={{ backgroundColor: ACCENT }}
            />
          </span>
          <span className="text-sm font-semibold uppercase tracking-widest text-white">
            CareerCoach
          </span>
        </Link>

        <h1 className="text-3xl font-semibold tracking-tight text-white">{title}</h1>
        <p className="mt-2 text-sm text-white/60">{subtitle}</p>

        <div className="mt-8">{children}</div>

        <div className="mt-8 text-center text-sm text-white/60">{footer}</div>
      </motion.div>
    </div>
  );
}
