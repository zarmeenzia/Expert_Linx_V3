"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";

const plans = [
  {
    number: "01",
    name: "Essential",
    subtitle: "For teams getting started",
    price: "Custom",
    description:
      "A practical Microsoft setup for businesses that want the essentials without unnecessary complexity.",
    features: [
      "Microsoft 365 guidance",
      "Licensing consultation",
      "Setup & configuration",
      "Basic support",
    ],
    bg: "bg-[#EDE5DE]",
  },
  {
    number: "02",
    name: "Growth",
    subtitle: "For growing businesses",
    price: "Custom",
    description:
      "Bring your workflows, people and business applications together with smarter Microsoft solutions.",
    features: [
      "Everything in Essential",
      "Power Platform",
      "Workflow automation",
      "Dynamics 365 guidance",
      "Priority support",
    ],
    bg: "bg-[#E3E8F0]",
    featured: true,
  },
  {
    number: "03",
    name: "Transform",
    subtitle: "For serious transformation",
    price: "Custom",
    description:
      "A complete Microsoft transformation strategy built around your business and long-term goals.",
    features: [
      "Everything in Growth",
      "Dynamics 365 transformation",
      "Custom Power Apps",
      "Advanced automation",
      "Dedicated consultation",
    ],
    bg: "bg-[#F0DDD7]",
  },
];

export default function Pricing() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="pricing"
      className="
        relative
        overflow-hidden
        px-5
        py-28
        md:px-10
        md:py-40
      "
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <motion.div
        className="
          absolute
          -left-40
          top-20
          h-96
          w-96
          rounded-full
          bg-[#E8D8D3]/60
          blur-3xl
        "
        animate={{
          x: [0, 40, 0],
          y: [0, -25, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          absolute
          -right-40
          bottom-10
          h-96
          w-96
          rounded-full
          bg-[#DCE3EF]/60
          blur-3xl
        "
        animate={{
          x: [0, -35, 0],
          y: [0, 25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* =====================================================
            TOP HEADING
        ====================================================== */}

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

            <p
              className="
                mb-5
                text-xs
                font-bold
                uppercase
                tracking-[.22em]
                text-plum
              "
            >
              04 / Pricing
            </p>

            <h2
              className="
                max-w-4xl
                text-5xl
                font-black
                leading-[.92]
                tracking-[-.06em]
                md:text-7xl
              "
            >
              No confusing packages.
              <br />

              <span className="text-muted">
                Just what you need.
              </span>
            </h2>

          </div>

          <p
            className="
              max-w-sm
              leading-7
              text-muted
            "
          >
            Every business is different. Explore our approach,
            then let&apos;s build the right Microsoft solution for you.
          </p>
        </motion.div>

        {/* =====================================================
            FEATURE / REVEAL CARD
        ====================================================== */}

        <AnimatePresence mode="wait">

          {!open && (
            <motion.div
              key="pricing-preview"
              initial={{
                opacity: 0,
                y: 50,
                scale: 0.96,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              exit={{
                opacity: 0,
                y: -30,
                scale: 0.96,
              }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                relative
                mt-16
                overflow-hidden
                rounded-[2.8rem]
                bg-plum
                p-8
                text-cream
                md:p-14
              "
            >

              {/* Decorative circles */}

              <motion.div
                className="
                  absolute
                  -right-24
                  -top-32
                  h-96
                  w-96
                  rounded-full
                  bg-blush/20
                  blur-3xl
                "
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 10, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="
                  absolute
                  -bottom-40
                  left-1/3
                  h-80
                  w-80
                  rounded-full
                  bg-white/5
                  blur-3xl
                "
                animate={{
                  x: [0, 40, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div
                className="
                  relative
                  grid
                  gap-12
                  md:grid-cols-[1fr_auto]
                  md:items-end
                "
              >

                <div>

                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      text-xs
                      font-bold
                      uppercase
                      tracking-[.2em]
                      text-cream/55
                    "
                  >
                    <Sparkles size={14} />

                    Flexible Microsoft solutions
                  </div>

                  <div
                    className="
                      mt-7
                      text-[6rem]
                      font-black
                      leading-none
                      tracking-[-.08em]
                      md:text-[10rem]
                    "
                  >
                    25%
                  </div>

                  <h3
                    className="
                      mt-3
                      max-w-2xl
                      text-2xl
                      font-bold
                      leading-tight
                      md:text-4xl
                    "
                  >
                    Explore available Microsoft
                    licensing opportunities.
                  </h3>

                  <p
                    className="
                      mt-5
                      max-w-xl
                      leading-7
                      text-cream/60
                    "
                  >
                    Pricing depends on your business, users and
                    Microsoft requirements. We&apos;ll help you find
                    the most practical option.
                  </p>

                </div>

                {/* BUTTON */}

                <motion.button
                  onClick={() => setOpen(true)}
                  whileHover={{
                    y: -6,
                    scale: 1.04,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="
                    group
                    flex
                    w-fit
                    items-center
                    gap-4
                    rounded-full
                    bg-cream
                    px-6
                    py-4
                    font-bold
                    text-ink
                  "
                >
                  View pricing

                  <span
                    className="
                      grid
                      h-8
                      w-8
                      place-items-center
                      rounded-full
                      bg-ink/5
                    "
                  >
                    <motion.span
                      whileHover={{
                        rotate: 45,
                      }}
                    >
                      <ArrowUpRight size={16} />
                    </motion.span>
                  </span>
                </motion.button>

              </div>

              {/* Bottom mini indicator */}

              <div
                className="
                  relative
                  mt-12
                  flex
                  items-center
                  gap-3
                  border-t
                  border-cream/10
                  pt-5
                  text-xs
                  font-bold
                  uppercase
                  tracking-widest
                  text-cream/40
                "
              >
                <motion.span
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="
                    h-2
                    w-2
                    rounded-full
                    bg-cream
                  "
                />

                Click to explore plans
              </div>

            </motion.div>
          )}

          {/* =====================================================
              ACTUAL PRICING
          ====================================================== */}

          {open && (
            <motion.div
              key="pricing-plans"
              initial={{
                opacity: 0,
                y: 60,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 40,
              }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-16"
            >

              {/* TOP BAR */}

              <div
                className="
                  mb-8
                  flex
                  items-center
                  justify-between
                "
              >

                <motion.p
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  className="
                    text-sm
                    font-bold
                    text-muted
                  "
                >
                  Choose your level of support
                </motion.p>

                <motion.button
                  onClick={() => setOpen(false)}
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-black/10
                    bg-white/40
                    px-4
                    py-2
                    text-xs
                    font-bold
                    backdrop-blur-md
                  "
                >
                  <X size={14} />
                  Close
                </motion.button>

              </div>

              {/* PLANS */}

              <div className="grid gap-5 lg:grid-cols-3">

                {plans.map((plan, i) => (

                  <motion.article
                    key={plan.name}
                    initial={{
                      opacity: 0,
                      y: 100,
                      scale: 0.9,
                    }}
                    animate={{
                      opacity: 1,
                      y: plan.featured ? -12 : 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.15,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: plan.featured ? -20 : -10,
                      scale: 1.025,
                    }}
                    className={`
                      group
                      relative
                      overflow-hidden
                      rounded-[2.4rem]
                      p-7
                      ${plan.bg}
                      shadow-[0_20px_60px_rgba(43,38,34,.07)]
                    `}
                  >

                    {/* Featured */}

                    {plan.featured && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0.7,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          delay: 0.6,
                          type: "spring",
                        }}
                        className="
                          absolute
                          right-6
                          top-6
                          rounded-full
                          bg-ink
                          px-3
                          py-1.5
                          text-[10px]
                          font-bold
                          uppercase
                          tracking-widest
                          text-cream
                        "
                      >
                        Most popular
                      </motion.div>
                    )}

                    {/* Number */}

                    <div
                      className="
                        flex
                        items-center
                        justify-between
                      "
                    >
                      <span className="text-sm font-bold">
                        {plan.number}
                      </span>

                      <motion.div
                        animate={{
                          rotate: [0, 8, -8, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.4,
                        }}
                        className="
                          grid
                          h-10
                          w-10
                          place-items-center
                          rounded-full
                          bg-white/40
                        "
                      >
                        <ArrowUpRight size={17} />
                      </motion.div>
                    </div>

                    {/* NAME */}

                    <div className="mt-12">

                      <p className="text-sm text-muted">
                        {plan.subtitle}
                      </p>

                      <h3
                        className="
                          mt-2
                          text-4xl
                          font-black
                          tracking-[-.05em]
                        "
                      >
                        {plan.name}
                      </h3>

                      <p
                        className="
                          mt-4
                          min-h-[84px]
                          leading-7
                          text-muted
                        "
                      >
                        {plan.description}
                      </p>

                    </div>

                    {/* PRICE */}

                    <div className="mt-8">

                      <span
                        className="
                          text-4xl
                          font-black
                          tracking-[-.05em]
                        "
                      >
                        {plan.price}
                      </span>

                      <span className="ml-2 text-sm text-muted">
                        tailored to you
                      </span>

                    </div>

                    {/* CTA */}

                    <motion.a
                      href="#contact"
                      whileHover={{
                        scale: 1.03,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="
                        mt-8
                        flex
                        items-center
                        justify-between
                        rounded-full
                        bg-white/50
                        px-5
                        py-4
                        text-sm
                        font-bold
                        backdrop-blur-md
                      "
                    >
                      Get started

                      <span
                        className="
                          grid
                          h-8
                          w-8
                          place-items-center
                          rounded-full
                          bg-black/5
                        "
                      >
                        <ArrowUpRight size={15} />
                      </span>
                    </motion.a>

                    {/* FEATURES */}

                    <div
                      className="
                        mt-8
                        border-t
                        border-black/10
                        pt-6
                      "
                    >

                      <p
                        className="
                          mb-4
                          text-xs
                          font-bold
                          uppercase
                          tracking-widest
                          text-muted
                        "
                      >
                        Includes
                      </p>

                      <div className="space-y-3">

                        {plan.features.map((feature, index) => (

                          <motion.div
                            key={feature}
                            initial={{
                              opacity: 0,
                              x: -15,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay:
                                0.5 +
                                i * 0.15 +
                                index * 0.08,
                            }}
                            className="
                              flex
                              items-center
                              gap-3
                              text-sm
                            "
                          >

                            <span
                              className="
                                grid
                                h-5
                                w-5
                                shrink-0
                                place-items-center
                                rounded-full
                                bg-black/5
                              "
                            >
                              <Check size={11} />
                            </span>

                            {feature}

                          </motion.div>

                        ))}

                      </div>

                    </div>

                    {/* SHINE */}

                    <motion.div
                      className="
                        pointer-events-none
                        absolute
                        -left-[100%]
                        top-0
                        h-full
                        w-[40%]
                        rotate-12
                        bg-white/30
                        blur-2xl
                      "
                      whileHover={{
                        left: "150%",
                      }}
                      transition={{
                        duration: 0.9,
                        ease: "easeInOut",
                      }}
                    />

                  </motion.article>

                ))}

              </div>

              {/* BOTTOM */}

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
                  delay: 0.9,
                }}
                className="
                  mt-10
                  flex
                  flex-col
                  items-center
                  justify-between
                  gap-4
                  border-t
                  border-black/10
                  pt-6
                  sm:flex-row
                "
              >

                <p className="text-sm text-muted">
                  Need something more specific?
                </p>

                <a
                  href="#contact"
                  className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-bold
                  "
                >
                  Talk to an expert
                  <ArrowUpRight size={15} />
                </a>

              </motion.div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </section>
  );
}