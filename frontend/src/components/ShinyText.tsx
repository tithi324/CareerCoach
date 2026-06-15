import { motion } from "framer-motion";

interface ShinyTextProps {
  text: string;
}

export function ShinyText({ text }: ShinyTextProps) {
  return (
    <motion.span
      className="inline-block relative text-transparent bg-clip-text"
      style={{
        backgroundImage: "linear-gradient(100deg, #64CEFB 0%, #ffffff 50%, #64CEFB 100%)",
        backgroundSize: "200% auto"
      }}
      animate={{
        backgroundPosition: ["200% center", "-200% center"],
      }}
      transition={{
        duration: 3,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      {text}
    </motion.span>
  );
}
