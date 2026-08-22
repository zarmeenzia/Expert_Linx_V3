"use client";

import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Boxes,
  CloudCog,
  Workflow,
} from "lucide-react";

const data = [
  {
    n: "01",
    title: "Dynamics 365",
    sub: "Business applications",
    text: "Connect customer experiences, operations and business processes with Microsoft Dynamics 365.",
    icon: Boxes,
    cls: "bg-[#EDE5DE]",
  },
  {
    n: "02",
    title: "Power Platform",
    sub: "Build & automate",
    text: "Create smarter workflows and applications with Power Apps, Power Automate and the Power Platform.",
    icon: Workflow,
    cls: "bg-[#E5E9F0]",
  },
  {
    n: "03",
    title: "Microsoft 365",
    sub: "Work better",
    text: "Give teams the productivity, collaboration and cloud tools they need to work from anywhere.",
    icon: CloudCog,
    cls: "bg-[#F0DED8]",
  },
];

export default function Services() {
  return (
    <section
  id="services"
  className="
    relative
    z-30
    bg-cream
    px-5
    py-24
    md:px-10
    md:py-32
  "
>

      {/* ================= BACKGROUND BLOBS ================= */}

      <motion.div
        className="
          blob
          absolute
          -left-32
          top-20
          h-72
          w-72
          bg-[#E8D8D3]
        "
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          blob
          absolute
          -right-32
          bottom-20
          h-80
          w-80
          bg-[#DCE3EF]
        "
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            flex
            flex-col
            justify-between
            gap-8
            md:flex-row
            md:items-end
          "
        >

          <div>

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
              }}
              className="
                mb-4
                text-xs
                font-bold
                uppercase
                tracking-[.22em]
                text-plum
              "
            >
              01 / Solutions
            </motion.p>

            <h2
              className="
                max-w-3xl
                text-5xl
                font-black
                tracking-[-.055em]
                md:text-7xl
              "
            >
              The Microsoft ecosystem,
              <br />
              <span className="text-muted">
                made useful.
              </span>
            </h2>

          </div>

          <motion.p
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="
              max-w-sm
              leading-7
              text-muted
            "
          >
            From licensing to transformation, we help you choose what
            actually fits.
          </motion.p>

        </motion.div>

        {/* ================= CARDS ================= */}

<div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {data.map((d, i) => {

            const Icon = d.icon;

            return (
              <motion.article
                key={d.title}
                initial={{
                  opacity: 0,
                  y: 80,
                  scale: 0.92,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
  once: true,
  amount: 0.05,
}}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -14,
                  scale: 1.025,
                  transition: {
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
                className={`
  group
  relative
  min-h-[440px]
                  overflow-hidden
                  rounded-[2.4rem]
                  p-7
                  ${d.cls}
                  shadow-[0_20px_60px_rgba(43,38,34,0.06)]
                `}
              >

                {/* TOP */}

                <div
                  className="
                    relative
                    z-20
                    flex
                    items-center
                    justify-between
                  "
                >

                  <span className="text-sm font-bold">
                    {d.n}
                  </span>

                  <motion.div
                    whileHover={{
                      rotate: 45,
                      scale: 1.12,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                    }}
                    className="
                      grid
                      h-11
                      w-11
                      place-items-center
                      rounded-full
                      bg-white/40
                      backdrop-blur-md
                    "
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>

                </div>

                {/* BACKGROUND GLOW */}

                <motion.div
                  className="
                    absolute
                    right-[-40px]
                    top-[22%]
                    h-52
                    w-52
                    rounded-full
                    bg-white/40
                    blur-3xl
                  "
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.35, 0.6, 0.35],
                  }}
                  transition={{
                    duration: 5 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* ORBIT SYSTEM */}

                <div
                  className="
                    absolute
                    left-1/2
                    top-[42%]
                    h-56
                    w-56
                    -translate-x-1/2
                    -translate-y-1/2
                  "
                >

                  {/* Outer orbit */}

                  <motion.div
                    className="
                      absolute
                      inset-0
                      rounded-full
                      border
                      border-black/5
                    "
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Inner orbit */}

                  <motion.div
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      h-36
                      w-36
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      border
                      border-black/5
                    "
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 14,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Dot 1 */}

                  <motion.div
                    className="
                      absolute
                      left-1/2
                      top-0
                      h-3
                      w-3
                      -translate-x-1/2
                      rounded-full
                      bg-plum/40
                    "
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      transformOrigin: "50% 112px",
                    }}
                  />

                  {/* Dot 2 */}

                  <motion.div
                    className="
                      absolute
                      bottom-0
                      left-1/2
                      h-2
                      w-2
                      -translate-x-1/2
                      rounded-full
                      bg-black/20
                    "
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      transformOrigin: "50% -112px",
                    }}
                  />

                  {/* CENTER ICON */}

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                      rotate: [-2, 2, -2],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{
                      scale: 1.12,
                      rotate: 8,
                    }}
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      grid
                      h-28
                      w-28
                      -translate-x-1/2
                      -translate-y-1/2
                      place-items-center
                      rounded-full
                      bg-white/45
                      shadow-[0_20px_50px_rgba(43,38,34,.08)]
                      backdrop-blur-xl
                    "
                  >

                    <Icon
                      size={58}
                      strokeWidth={1.4}
                      className="opacity-70"
                    />

                  </motion.div>

                </div>

                {/* FLOATING DOTS */}

                <motion.div
                  className="
                    absolute
                    left-10
                    top-[40%]
                    h-2
                    w-2
                    rounded-full
                    bg-black/15
                  "
                  animate={{
                    y: [0, -12, 0],
                    opacity: [0.2, 0.7, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <motion.div
                  className="
                    absolute
                    right-12
                    top-[48%]
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-black/15
                  "
                  animate={{
                    y: [0, 14, 0],
                    opacity: [0.2, 0.7, 0.2],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />

                {/* CONTENT */}

                <motion.div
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
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35 + i * 0.15,
                  }}
                  className="
                    absolute
                    bottom-7
                    left-7
                    right-7
                    z-20
                  "
                >

                  <p className="text-sm text-muted">
                    {d.sub}
                  </p>

                  <h3
                    className="
                      mt-2
                      text-3xl
                      font-black
                      tracking-tight
                    "
                  >
                    {d.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      max-w-sm
                      leading-7
                      text-muted
                    "
                  >
                    {d.text}
                  </p>

                  {/* Bottom line */}

                  <div
                    className="
                      mt-5
                      h-[2px]
                      w-full
                      overflow-hidden
                      bg-black/10
                    "
                  >

                    <motion.div
                      initial={{
                        x: "-100%",
                      }}
                      whileInView={{
                        x: "0%",
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.7 + i * 0.15,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="
                        h-full
                        w-full
                        bg-black/30
                      "
                    />

                  </div>

                </motion.div>

                {/* HOVER SHINE */}

                <motion.div
                  className="
                    pointer-events-none
                    absolute
                    -left-[100%]
                    top-0
                    h-full
                    w-[45%]
                    rotate-12
                    bg-white/30
                    blur-2xl
                  "
                  whileHover={{
                    left: "150%",
                  }}
                  transition={{
                    duration: 0.8,
                    ease: "easeInOut",
                  }}
                />

              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM TEXT */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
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
            delay: 0.2,
          }}
          className="
            mt-12
            flex
            items-center
            justify-between
            border-t
            border-black/10
            pt-6
          "
        >

          <p className="text-sm text-muted">
            One ecosystem. Multiple possibilities.
          </p>

          <div
            className="
              hidden
              items-center
              gap-2
              text-xs
              font-bold
              uppercase
              tracking-widest
              text-muted
              sm:flex
            "
          >
            <span className="h-2 w-2 rounded-full bg-plum" />
            Explore the ecosystem
          </div>

        </motion.div>

      </div>

    </section>
  );
}