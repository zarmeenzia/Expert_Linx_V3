"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const items = [
  {
    title: "Clarity",
    description:
      "Complex Microsoft choices become simple decisions.",
    icon: Compass,
    number: "01",
    label: "SIMPLIFY",
    bg: "bg-[#F4E8E2]",
  },
  {
    title: "Expertise",
    description:
      "Microsoft-focused guidance from licensing to transformation.",
    icon: Lightbulb,
    number: "02",
    label: "GUIDE",
    bg: "bg-[#E8EDF4]",
  },
  {
    title: "Confidence",
    description:
      "A partner that understands the technology and the business.",
    icon: ShieldCheck,
    number: "03",
    label: "TRUST",
    bg: "bg-[#EDE9E2]",
  },
  {
    title: "Value",
    description:
      "Solutions selected for outcomes, not technology for technology's sake.",
    icon: Sparkles,
    number: "04",
    label: "IMPACT",
    bg: "bg-[#E9E4EF]",
  },
];

const cardVariants = {
  hidden: (index: number) => ({
    opacity: 0,
    x: index % 2 === 0 ? -80 : 80,
    y: 60,
    rotate: index % 2 === 0 ? -4 : 4,
    scale: 0.92,
  }),

  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      delay: index * 0.12,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Why() {
  return (
    <section
      id="why-us"
      className="
        relative
        overflow-hidden
        bg-cream2
        px-5
        pt-8
        pb-12
        md:px-10
        md:pt-10
        md:pb-16
      "
    >
      {/* =========================================================
          BACKGROUND BLOBS
      ========================================================= */}

      <motion.div
        className="
          pointer-events-none
          absolute
          -left-40
          top-20
          h-80
          w-80
          rounded-full
          bg-blush/40
          blur-3xl
        "
        animate={{
          x: [0, 45, 0],
          y: [0, -35, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-10
          h-96
          w-96
          rounded-full
          bg-blue/30
          blur-3xl
        "
        animate={{
          x: [0, -45, 0],
          y: [0, 35, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          pointer-events-none
          absolute
          right-[18%]
          top-[18%]
          h-20
          w-20
          rounded-full
          bg-white/50
          blur-2xl
        "
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}

      <div className="relative mx-auto max-w-6xl">

        {/* =======================================================
            HEADER
        ======================================================= */}

        <div className="max-w-3xl">

          {/* SECTION LABEL */}

          <motion.p
            initial={{
              opacity: 0,
              x: -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.4,
            }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              flex
              items-center
              gap-3
              text-xs
              font-bold
              uppercase
              tracking-[.22em]
              text-plum
            "
          >
            <motion.span
              initial={{
                scale: 0,
              }}
              whileInView={{
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}
              className="
                h-2
                w-2
                rounded-full
                bg-plum
              "
            />

            03 / Why ExpertLinx
          </motion.p>

          {/* =====================================================
              HEADING

              IMPORTANT:
              No clipPath here.
              This prevents the heading from disappearing.
          ===================================================== */}

          <motion.h2
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.75,
              delay: 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              mt-1
              text-5xl
              font-black
              leading-[0.92]
              tracking-[-.055em]
              md:text-7xl
            "
          >
            Technology that feels{" "}
            <span className="text-plum">
              human.
            </span>
          </motion.h2>

          {/* =====================================================
              DESCRIPTION

              Very small gap from heading.
          ===================================================== */}

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.65,
              delay: 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              mt-3
              max-w-2xl
              text-base
              leading-7
              text-muted
              md:text-lg
            "
          >
            We remove the complexity around Microsoft technology
            and replace it with practical decisions that move your
            business forward.
          </motion.p>

        </div>

        {/* =======================================================
            CARDS
        ======================================================= */}

        <div className="relative mt-8 md:mt-10">

          {/* CENTER VERTICAL LINE */}

          <motion.div
            initial={{
              scaleY: 0,
              opacity: 0,
            }}
            whileInView={{
              scaleY: 1,
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              absolute
              left-1/2
              top-0
              hidden
              h-full
              w-px
              origin-top
              bg-black/10
              md:block
            "
          />

          <div className="grid gap-5 md:grid-cols-2">

            {items.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.18,
                  }}
                  whileHover={{
                    y: -12,
                    scale: 1.025,
                    rotate: i % 2 === 0 ? 1 : -1,
                    transition: {
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }}
                  className={`
                    group
                    relative
                    min-h-[320px]
                    overflow-hidden
                    rounded-[2rem]
                    border
                    border-black/5
                    ${item.bg}
                    p-7
                    shadow-[0_20px_60px_rgba(43,38,34,.05)]
                    md:p-9
                  `}
                >

                  {/* =================================================
                      CARD GLOW
                  ================================================= */}

                  <motion.div
                    className="
                      pointer-events-none
                      absolute
                      -right-24
                      -top-24
                      h-60
                      w-60
                      rounded-full
                      bg-white/50
                      blur-3xl
                    "
                    whileHover={{
                      scale: 1.5,
                      opacity: 0.9,
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                  />

                  {/* SECOND GLOW */}

                  <motion.div
                    className="
                      pointer-events-none
                      absolute
                      -bottom-20
                      -left-20
                      h-48
                      w-48
                      rounded-full
                      bg-plum/5
                      blur-3xl
                    "
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                      duration: 6 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* =================================================
                      TOP ROW
                  ================================================= */}

                  <div
                    className="
                      relative
                      z-10
                      flex
                      items-center
                      justify-between
                    "
                  >

                    {/* ICON */}

                    <motion.div
                      whileHover={{
                        rotate: 15,
                        scale: 1.15,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15,
                      }}
                      className="
                        grid
                        h-12
                        w-12
                        place-items-center
                        rounded-full
                        bg-white/55
                        shadow-sm
                        backdrop-blur-md
                      "
                    >
                      <Icon
                        size={24}
                        strokeWidth={1.8}
                      />
                    </motion.div>

                    {/* LABEL */}

                    <div className="flex items-center gap-4">

                      <span
                        className="
                          text-[10px]
                          font-bold
                          tracking-[.18em]
                          text-muted
                        "
                      >
                        {item.label}
                      </span>

                      <span
                        className="
                          text-xs
                          font-bold
                          text-muted
                        "
                      >
                        {item.number}
                      </span>

                    </div>

                  </div>

                  {/* =================================================
                      LARGE BACKGROUND NUMBER
                  ================================================= */}

                  <motion.span
                    initial={{
                      opacity: 0,
                      scale: 0.6,
                    }}
                    whileInView={{
                      opacity: 0.055,
                      scale: 1,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.12 + 0.3,
                    }}
                    className="
                      pointer-events-none
                      absolute
                      right-4
                      top-12
                      text-[140px]
                      font-black
                      leading-none
                    "
                  >
                    {item.number}
                  </motion.span>

                  {/* =================================================
                      CARD CONTENT
                  ================================================= */}

                  <div className="relative z-10 mt-14">

                    <motion.h3
                      whileHover={{
                        x: 6,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="
                        text-3xl
                        font-black
                        tracking-tight
                      "
                    >
                      {item.title}
                    </motion.h3>

                    <p
                      className="
                        mt-3
                        max-w-md
                        leading-7
                        text-muted
                      "
                    >
                      {item.description}
                    </p>

                    {/* CARD BOTTOM */}

                    <div
                      className="
                        mt-6
                        flex
                        items-center
                        justify-between
                      "
                    >

                      {/* PROGRESS */}

                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        whileInView={{
                          width: "65%",
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 0.9,
                          delay: i * 0.12 + 0.45,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="
                          h-[2px]
                          bg-plum/30
                        "
                      />

                      {/* ARROW */}

                      <motion.div
                        whileHover={{
                          rotate: 45,
                          scale: 1.15,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 15,
                        }}
                        className="
                          grid
                          h-10
                          w-10
                          place-items-center
                          rounded-full
                          bg-ink
                          text-cream
                          shadow-lg
                        "
                      >
                        <ArrowUpRight size={17} />
                      </motion.div>

                    </div>

                  </div>

                  {/* =================================================
                      FLOATING DOT
                  ================================================= */}

                  <motion.div
                    className="
                      absolute
                      left-8
                      top-1/2
                      h-2
                      w-2
                      rounded-full
                      bg-plum/30
                    "
                    animate={{
                      y: [0, -12, 0],
                      opacity: [0.2, 0.7, 0.2],
                    }}
                    transition={{
                      duration: 3 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* =================================================
                      HOVER SHINE
                  ================================================= */}

                  <motion.div
                    className="
                      pointer-events-none
                      absolute
                      -left-[100%]
                      top-0
                      h-full
                      w-[42%]
                      rotate-12
                      bg-white/45
                      blur-2xl
                    "
                    whileHover={{
                      left: "140%",
                    }}
                    transition={{
                      duration: 0.85,
                      ease: "easeInOut",
                    }}
                  />

                </motion.article>
              );
            })}

          </div>
        </div>

        {/* =======================================================
            BOTTOM STATEMENT
        ======================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            relative
            mt-10
            overflow-hidden
            rounded-[2rem]
            border
            border-black/5
            bg-white/45
            px-6
            py-7
            shadow-[0_15px_50px_rgba(43,38,34,.04)]
            backdrop-blur-md
            md:mt-12
            md:px-9
            md:py-8
          "
        >

          {/* DECORATIVE CIRCLE */}

          <motion.div
            className="
              pointer-events-none
              absolute
              -right-10
              -top-16
              h-40
              w-40
              rounded-full
              bg-plum/5
              blur-2xl
            "
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div
            className="
              relative
              z-10
              flex
              flex-col
              gap-5
              md:flex-row
              md:items-center
              md:justify-between
            "
          >

            {/* TEXT */}

            <div className="max-w-2xl">

              <motion.p
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                }}
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[.2em]
                  text-plum
                "
              >
                Built around your business
              </motion.p>

              <motion.h3
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.3,
                }}
                className="
                  mt-2
                  text-2xl
                  font-black
                  tracking-tight
                  md:text-3xl
                "
              >
                Less complexity. More clarity. Better outcomes.
              </motion.h3>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.4,
                }}
                className="
                  mt-2
                  max-w-xl
                  text-sm
                  leading-6
                  text-muted
                "
              >
                We help organizations make confident technology
                decisions that create measurable business value.
              </motion.p>

            </div>

            {/* MOVE FORWARD */}

            <motion.div
              whileHover={{
                x: 6,
                scale: 1.05,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="
                flex
                shrink-0
                items-center
                gap-3
                text-sm
                font-bold
                text-ink
              "
            >
              <span>
                Move forward
              </span>

              <motion.span
                whileHover={{
                  rotate: 45,
                }}
                className="
                  grid
                  h-10
                  w-10
                  place-items-center
                  rounded-full
                  bg-plum
                  text-white
                  shadow-md
                "
              >
                <ArrowUpRight size={17} />
              </motion.span>

            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}