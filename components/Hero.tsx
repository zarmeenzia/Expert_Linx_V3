"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  MousePointer2,
} from "lucide-react";

import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /* =========================================================
     HERO CONTENT
  ========================================================= */

  const contentY = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 0.85],
    [0, -10, -45, -120]
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 0.72, 0.88],
    [1, 1, 0.8, 0]
  );

  const contentScale = useTransform(
    scrollYProgress,
    [0, 0.65, 0.9],
    [1, 0.99, 0.96]
  );

  /* =========================================================
     RIGHT VISUAL
  ========================================================= */

  const visualY = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [0, -10, -25, -50]
  );

  const visualScale = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [1, 0.99, 0.96]
  );

  const visualOpacity = useTransform(
    scrollYProgress,
    [0, 0.65, 0.9, 1],
    [1, 1, 1, 1]
  );

  /* =========================================================
     MICROSOFT 365 CARD
     
     IMPORTANT:
     Card now moves gradually instead of flying 620px down.
     This makes it feel like it is leaving one screen
     and entering the next screen.
  ========================================================= */

  const cardX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, -5, -15, -25, -35]
  );

  const cardY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1],
    [0, 10, 25, 45, 75, 110, 160]
  );

  const cardScale = useTransform(
    scrollYProgress,
    [0, 0.45, 0.75, 1],
    [1, 1, 0.99, 0.97]
  );

  const cardRotate = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [-2, 0, 2, 4]
  );

  /* 
     KEEP OPACITY AT 1.
     We don't want the card to fade away.
  */
  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, 1, 1]
  );

  /* =========================================================
     DISCOUNT CARD
  ========================================================= */

  const discountY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1],
    [0, 12, 30, 55, 85, 120, 170]
  );

  const discountX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, 5, 15]
  );

  const discountRotate = useTransform(
    scrollYProgress,
    [0, 0.4, 0.7, 1],
    [0, 2, 5, 8]
  );

  const discountOpacity = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, 1, 1]
  );

  /* =========================================================
     POINTER
  ========================================================= */

  const pointerY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1],
    [0, 12, 30, 60, 95, 135, 180]
  );

  const pointerX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, -5, -15]
  );

  const pointerRotate = useTransform(
    scrollYProgress,
    [0, 0.4, 0.7, 1],
    [0, 2, 5, 9]
  );

  const pointerOpacity = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, 1, 1]
  );

  /* =========================================================
     ORB
  ========================================================= */

  const orbY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, 25, 60]
  );

  const orbScale = useTransform(
    scrollYProgress,
    [0, 0.6, 1],
    [1, 0.99, 0.95]
  );

  const orbRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, 3, 8]
  );

  /* =========================================================
     SCROLL INDICATOR
  ========================================================= */

  const scrollIndicatorOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.35],
    [1, 1, 0]
  );

  return (
    <section
      ref={ref}
      id="hero"
      className="
        relative
        z-10
        h-[145vh]
      "
    >
      {/* =====================================================
          STICKY HERO

          overflow-visible is important because the cards
          are allowed to move outside the hero viewport.
      ====================================================== */}

      <div
        className="
          sticky
          top-0
          h-screen
          overflow-visible
        "
      >
        {/* ===================================================
            BACKGROUND
        ==================================================== */}

        <div
          className="
            hero-bg
            grid-lines
            absolute
            inset-0
            overflow-visible
            px-5
            pt-24
            md:px-10
            md:pt-28
          "
        >
          {/* =================================================
              LEFT BLOB
          ================================================== */}

          <motion.div
            className="
              blob
              absolute
              left-[3%]
              top-[12%]
              h-72
              w-72
              bg-blush/70
            "
            animate={{
              x: [0, 25, 0],
              y: [0, -20, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* =================================================
              RIGHT BLOB
          ================================================== */}

          <motion.div
            className="
              blob
              absolute
              right-[4%]
              top-[20%]
              h-96
              w-96
              bg-blue/70
            "
            animate={{
              x: [0, -30, 0],
              y: [0, 25, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* =================================================
              MAIN CONTENT
          ================================================== */}

          <motion.div
            style={{
              y: contentY,
              opacity: contentOpacity,
              scale: contentScale,
            }}
            className="
              relative
              z-10
              mx-auto
              grid
              min-h-[78vh]
              max-w-6xl
              items-center
              gap-8
              lg:grid-cols-[1.05fr_.95fr]
            "
          >
            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div>
              {/* BADGE */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  pill
                  mb-5
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  px-4
                  py-2
                  text-xs
                  font-bold
                  uppercase
                  tracking-[.15em]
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
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.6, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                Official Microsoft Partner
              </motion.div>

              {/* HEADING */}

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  max-w-4xl
                  text-6xl
                  font-black
                  leading-[.88]
                  tracking-[-.065em]
                  sm:text-7xl
                  md:text-[7rem]
                "
              >
                Microsoft
                <br />

                <span className="text-plum">
                  without
                </span>

                <br />

                the noise.
              </motion.h1>

              {/* DESCRIPTION */}

              <motion.p
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  mt-6
                  max-w-xl
                  text-lg
                  leading-8
                  text-muted
                  md:text-xl
                "
              >
                Microsoft licensing, Dynamics 365, Power Platform and
                Microsoft 365 — brought together with clear advice and
                practical transformation.
              </motion.p>

              {/* =================================================
                  BUTTONS
              ================================================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.5,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  mt-7
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {/* EXPLORE */}

                <motion.a
                  href="#services"
                  whileHover={{
                    y: -5,
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                    relative
                    z-30
                    flex
                    items-center
                    gap-3
                    rounded-full
                    bg-plum
                    px-6
                    py-4
                    font-bold
                    text-cream
                    shadow-soft
                  "
                >
                  Explore solutions

                  <span
                    className="
                      grid
                      h-7
                      w-7
                      place-items-center
                      rounded-full
                      bg-cream/15
                    "
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </motion.a>

                {/* TALK */}

                <motion.a
                  href="#contact"
                  whileHover={{
                    y: -5,
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                    relative
                    z-30
                    flex
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-black/10
                    bg-cream/60
                    px-6
                    py-4
                    font-bold
                    backdrop-blur-md
                  "
                >
                  Talk to an expert

                  <span
                    className="
                      grid
                      h-7
                      w-7
                      place-items-center
                      rounded-full
                      bg-white/40
                    "
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </motion.a>
              </motion.div>
            </div>

            {/* =================================================
                RIGHT VISUAL
            ================================================== */}

            <motion.div
              style={{
                y: visualY,
                scale: visualScale,
                opacity: visualOpacity,
              }}
              className="
                relative
                mx-auto
                h-[450px]
                w-full
                max-w-[500px]
              "
            >
              {/* =================================================
                  ORB
              ================================================== */}

              <motion.div
                style={{
                  y: orbY,
                  scale: orbScale,
                  rotate: orbRotate,
                }}
                animate={{
                  scale: [1, 1.04, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  orb
                  absolute
                  left-[12%]
                  top-[12%]
                  h-64
                  w-64
                  rounded-[35%]
                  bg-gradient-to-br
                  from-cream
                  via-blush
                  to-sand
                  md:h-80
                  md:w-80
                "
              />

              {/* =================================================
                  MICROSOFT 365 CARD
              ================================================== */}

              <motion.div
                style={{
                  x: cardX,
                  y: cardY,
                  rotate: cardRotate,
                  scale: cardScale,
                  opacity: cardOpacity,
                }}
                className="
                  absolute
                  right-0
                  top-[8%]
                  z-30
                  will-change-transform
                "
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    glass
                    w-64
                    rounded-[2rem]
                    p-5
                    shadow-card
                    md:w-72
                  "
                >
                  <div
                    className="
                      flex
                      justify-between
                      text-xs
                      font-bold
                      text-muted
                    "
                  >
                    <span>MICROSOFT 365</span>
                    <span>01</span>
                  </div>

                  <div
                    className="
                      mt-14
                      text-5xl
                      font-black
                      tracking-[-.06em]
                    "
                  >
                    365
                  </div>

                  <p className="mt-2 text-sm text-muted">
                    Productivity, connected.
                  </p>

                  <div className="mt-7 flex gap-2">
                    {["Word", "Teams", "Cloud"].map((x) => (
                      <span
                        key={x}
                        className="
                          rounded-full
                          bg-cream2
                          px-3
                          py-1
                          text-[10px]
                          font-bold
                        "
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* =================================================
                  DISCOUNT CARD
              ================================================== */}

              <motion.div
                style={{
                  x: discountX,
                  y: discountY,
                  rotate: discountRotate,
                  opacity: discountOpacity,
                }}
                className="
                  absolute
                  bottom-[12%]
                  left-0
                  z-30
                  will-change-transform
                "
              >
                <motion.div
                  animate={{
                    y: [0, 8, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    glass
                    rounded-3xl
                    p-5
                    shadow-soft
                  "
                >
                  <div className="text-5xl font-black">
                    25%
                  </div>

                  <p className="text-sm text-muted">
                    discount highlight
                  </p>
                </motion.div>
              </motion.div>

              {/* =================================================
                  POINTER
              ================================================== */}

              <motion.div
                style={{
                  x: pointerX,
                  y: pointerY,
                  rotate: pointerRotate,
                  opacity: pointerOpacity,
                }}
                className="
                  absolute
                  bottom-[5%]
                  right-[9%]
                  z-30
                  will-change-transform
                "
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    grid
                    h-20
                    w-20
                    place-items-center
                    rounded-full
                    bg-ink
                    text-cream
                    shadow-soft
                  "
                >
                  <MousePointer2 size={22} />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* =====================================================
              SCROLL INDICATOR
          ====================================================== */}

          <motion.div
            style={{
              opacity: scrollIndicatorOpacity,
            }}
            className="
              absolute
              bottom-5
              left-1/2
              z-30
              flex
              -translate-x-1/2
              items-center
              gap-3
              text-xs
              font-bold
              uppercase
              tracking-[.18em]
              text-muted
            "
          >
            <ArrowDown size={15} />

            Scroll to explore
          </motion.div>
        </div>
      </div>
    </section>
  );
}