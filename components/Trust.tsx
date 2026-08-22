"use client";

import { motion } from "framer-motion";

const items = [
  "Microsoft Partner",
  "Dynamics 365",
  "Power Platform",
  "Microsoft 365",
  "Digital Transformation",
  "Cloud Solutions",
];

export default function Trust() {
  return (
    <section
      className="
        relative
        z-20
        -mt-px
        overflow-hidden
        border-y
        border-black/5
        bg-cream2
        py-5
      "
    >
      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex w-max gap-12"
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="
              flex
              items-center
              gap-3
              whitespace-nowrap
              text-sm
              font-bold
              text-muted
            "
          >
            <motion.span
              className="
                h-2
                w-2
                rounded-full
                bg-plum
              "
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {item}
          </div>
        ))}
      </motion.div>
    </section>
  );
}