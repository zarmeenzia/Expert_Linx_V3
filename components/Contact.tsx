"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  Mail,
  X,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* =====================================================
     MAGNETIC BUTTON
  ====================================================== */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 180,
    damping: 18,
  });

  const springY = useSpring(mouseY, {
    stiffness: 180,
    damping: 18,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    mouseX.set(x * 0.12);
    mouseY.set(y * 0.12);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  /* =====================================================
     FORM
  ====================================================== */

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="
        relative
        min-h-[100vh]
        overflow-hidden
        bg-ink
        px-5
        py-32
        text-cream
        md:px-10
        md:py-44
      "
    >

      {/* =====================================================
          AMBIENT LIGHT
      ====================================================== */}

      <motion.div
        className="
          absolute
          -left-40
          top-20
          h-[500px]
          w-[500px]
          rounded-full
          bg-plum
          opacity-30
          blur-[120px]
        "
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="
          absolute
          -right-40
          bottom-0
          h-[550px]
          w-[550px]
          rounded-full
          bg-blush
          opacity-20
          blur-[140px]
        "
        animate={{
          x: [0, -70, 0],
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          GRID
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.07]
          [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      {/* =====================================================
          FLOATING ORBS
      ====================================================== */}

      <motion.div
        className="
          absolute
          left-[15%]
          top-[25%]
          h-2
          w-2
          rounded-full
          bg-white/60
        "
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 1, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="
          absolute
          right-[18%]
          top-[35%]
          h-3
          w-3
          rounded-full
          bg-white/40
        "
        animate={{
          y: [0, 25, 0],
          opacity: [0.2, 0.8, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />

      {/* =====================================================
          MAIN CONTACT EXPERIENCE
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* TOP LABEL */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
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
            duration: 0.8,
          }}
          className="
            flex
            items-center
            justify-between
            text-xs
            font-bold
            uppercase
            tracking-[.22em]
            text-white/40
          "
        >
          <span>05 / Contact</span>

          <span className="hidden sm:block">
            Let's build something useful.
          </span>
        </motion.div>

        {/* =================================================
            HERO CONTACT CARD
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 80,
            scale: 0.94,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            relative
            mt-10
            overflow-hidden
            rounded-[3rem]
            border
            border-white/10
            bg-white/[0.055]
            p-8
            shadow-[0_40px_120px_rgba(0,0,0,.25)]
            backdrop-blur-2xl
            md:p-14
            lg:p-20
          "
        >

          {/* CARD LIGHT */}

          <motion.div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-72
              w-72
              rounded-full
              bg-white/10
              blur-3xl
            "
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
            }}
          />

          <div className="relative">

            {/* ICON */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
                rotate: -30,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                type: "spring",
                stiffness: 160,
                damping: 14,
              }}
              className="
                grid
                h-14
                w-14
                place-items-center
                rounded-2xl
                bg-white
                text-ink
              "
            >
              <Mail size={22} />
            </motion.div>

            {/* HEADING */}

            <motion.h2
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.35,
                duration: 0.9,
              }}
              className="
                mt-10
                max-w-5xl
                text-5xl
                font-black
                leading-[.9]
                tracking-[-.065em]
                md:text-7xl
                lg:text-[8.5rem]
              "
            >
              Let's make
              <br />

              <span className="text-white/35">
                Microsoft
              </span>{" "}

              <span className="text-blush">
                work.
              </span>
            </motion.h2>

            {/* DESCRIPTION */}

            <motion.p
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
                delay: 0.55,
                duration: 0.8,
              }}
              className="
                mt-8
                max-w-xl
                text-lg
                leading-8
                text-white/50
              "
            >
              Have a challenge, a transformation idea, or simply
              don't know where to start? Let's figure it out
              together.
            </motion.p>

            {/* =================================================
                PREMIUM CTA
            ================================================== */}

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
                delay: 0.7,
                duration: 0.8,
              }}
              className="mt-10"
            >
              <motion.button
                style={{
                  x: springX,
                  y: springY,
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => setOpen(true)}
                whileTap={{
                  scale: 0.96,
                }}
                className="
                  group
                  relative
                  flex
                  items-center
                  gap-5
                  overflow-hidden
                  rounded-full
                  bg-cream
                  px-6
                  py-3
                  text-ink
                  shadow-[0_20px_60px_rgba(0,0,0,.25)]
                "
              >

                {/* SHINE */}

                <motion.span
                  className="
                    absolute
                    inset-y-0
                    -left-[100%]
                    w-1/2
                    skew-x-[-20deg]
                    bg-white/60
                  "
                  animate={{
                    left: ["-100%", "180%"],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                />

                <span className="relative z-10 font-bold">
                  Open conversation
                </span>

                <span
                  className="
                    relative
                    z-10
                    grid
                    h-10
                    w-10
                    place-items-center
                    rounded-full
                    bg-ink
                    text-cream
                    transition-transform
                    duration-300
                    group-hover:rotate-45
                  "
                >
                  <ArrowUpRight size={17} />
                </span>
              </motion.button>
            </motion.div>

          </div>
        </motion.div>

        {/* =================================================
            BOTTOM INFO
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.8,
          }}
          className="
            mt-6
            flex
            flex-col
            justify-between
            gap-3
            text-xs
            uppercase
            tracking-widest
            text-white/30
            sm:flex-row
          "
        >
          <span>Microsoft • Dynamics • Power Platform</span>

          <span>Start a conversation →</span>
        </motion.div>

      </div>

      {/* =====================================================
          FULLSCREEN CONVERSATION OVERLAY
      ====================================================== */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              z-[9999]
              flex
              items-center
              justify-center
              bg-ink
              px-5
              py-6
              md:px-10
            "
          >

            {/* =================================================
                CURTAIN PANELS
            ================================================== */}

            <motion.div
              initial={{
                scaleY: 1,
              }}
              animate={{
                scaleY: 0,
              }}
              exit={{
                scaleY: 1,
              }}
              transition={{
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                transformOrigin: "top",
              }}
              className="
                pointer-events-none
                absolute
                inset-0
                z-50
                bg-plum
              "
            />

            {/* =================================================
                BACKGROUND
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.4,
              }}
              className="
                absolute
                inset-0
                overflow-hidden
              "
            >

              <motion.div
                className="
                  absolute
                  -left-40
                  top-0
                  h-[600px]
                  w-[600px]
                  rounded-full
                  bg-blush/20
                  blur-[130px]
                "
                animate={{
                  x: [0, 80, 0],
                  y: [0, -40, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                }}
              />

              <motion.div
                className="
                  absolute
                  -right-40
                  bottom-0
                  h-[600px]
                  w-[600px]
                  rounded-full
                  bg-blue/20
                  blur-[130px]
                "
                animate={{
                  x: [0, -60, 0],
                  y: [0, 40, 0],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                }}
              />

            </motion.div>

            {/* =================================================
                CLOSE
            ================================================== */}

            <motion.button
              initial={{
                opacity: 0,
                scale: 0,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.9,
                type: "spring",
              }}
              whileHover={{
                rotate: 90,
                scale: 1.1,
              }}
              onClick={() => setOpen(false)}
              className="
                absolute
                right-6
                top-6
                z-[100]
                grid
                h-12
                w-12
                place-items-center
                rounded-full
                border
                border-white/10
                bg-white/10
                text-white
                backdrop-blur-xl
              "
            >
              <X size={20} />
            </motion.button>

            {/* =================================================
                FORM CONTAINER
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 80,
                scale: 0.92,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                delay: 0.45,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                relative
                z-10
                max-h-[90vh]
                w-full
                max-w-5xl
                overflow-y-auto
                rounded-[3rem]
                border
                border-white/10
                bg-white/[0.07]
                p-7
                shadow-[0_50px_150px_rgba(0,0,0,.35)]
                backdrop-blur-2xl
                md:p-10
                lg:p-14
              "
            >

              <AnimatePresence mode="wait">

                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                  >

                    {/* HEADER */}

                    <div
                      className="
                        grid
                        gap-8
                        md:grid-cols-[.8fr_1.2fr]
                        md:items-end
                      "
                    >

                      <div>

                        <div
                          className="
                            flex
                            items-center
                            gap-3
                            text-xs
                            font-bold
                            uppercase
                            tracking-[.2em]
                            text-white/40
                          "
                        >
                          <Sparkles size={14} />
                          Let's talk
                        </div>

                        <h3
                          className="
                            mt-5
                            text-4xl
                            font-black
                            leading-none
                            tracking-[-.05em]
                            md:text-6xl
                          "
                        >
                          Tell us
                          <br />
                          what's
                          <br />
                          <span className="text-blush">
                            next.
                          </span>
                        </h3>

                      </div>

                      <p
                        className="
                          max-w-md
                          text-base
                          leading-7
                          text-white/45
                        "
                      >
                        You don't need to have everything figured
                        out. Tell us what you're working on and
                        we'll help you find the right direction.
                      </p>

                    </div>

                    {/* FORM */}

                    <form
                      onSubmit={handleSubmit}
                      className="mt-10"
                    >

                      <div className="grid gap-5 md:grid-cols-2">

                        <div>
                          <label className="mb-2 block text-sm font-bold text-white/70">
                            Your name
                          </label>

                          <input
                            required
                            type="text"
                            placeholder="Your name"
                            className="
                              w-full
                              rounded-2xl
                              border
                              border-white/10
                              bg-white/5
                              px-5
                              py-4
                              text-white
                              outline-none
                              placeholder:text-white/25
                              transition
                              focus:border-white/30
                              focus:bg-white/10
                            "
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-bold text-white/70">
                            Email
                          </label>

                          <input
                            required
                            type="email"
                            placeholder="you@company.com"
                            className="
                              w-full
                              rounded-2xl
                              border
                              border-white/10
                              bg-white/5
                              px-5
                              py-4
                              text-white
                              outline-none
                              placeholder:text-white/25
                              transition
                              focus:border-white/30
                              focus:bg-white/10
                            "
                          />
                        </div>

                      </div>

                      <div className="mt-5">

                        <label className="mb-2 block text-sm font-bold text-white/70">
                          What are you looking for?
                        </label>

                        <select
                          required
                          defaultValue=""
                          className="
                            w-full
                            rounded-2xl
                            border
                            border-white/10
                            bg-[#25202d]
                            px-5
                            py-4
                            text-white
                            outline-none
                            focus:border-white/30
                          "
                        >
                          <option value="" disabled>
                            Choose an area
                          </option>

                          <option>
                            Dynamics 365
                          </option>

                          <option>
                            Power Platform
                          </option>

                          <option>
                            Microsoft 365
                          </option>

                          <option>
                            Licensing
                          </option>

                          <option>
                            Digital Transformation
                          </option>

                          <option>
                            Not sure yet
                          </option>
                        </select>

                      </div>

                      <div className="mt-5">

                        <label className="mb-2 block text-sm font-bold text-white/70">
                          Tell us about it
                        </label>

                        <textarea
                          required
                          rows={5}
                          placeholder="A few words about your challenge..."
                          className="
                            w-full
                            resize-none
                            rounded-2xl
                            border
                            border-white/10
                            bg-white/5
                            px-5
                            py-4
                            text-white
                            outline-none
                            placeholder:text-white/25
                            transition
                            focus:border-white/30
                            focus:bg-white/10
                          "
                        />

                      </div>

                      {/* SEND */}

                      <motion.button
                        whileHover={{
                          y: -4,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        type="submit"
                        className="
                          group
                          mt-6
                          flex
                          w-full
                          items-center
                          justify-center
                          gap-4
                          rounded-2xl
                          bg-cream
                          px-6
                          py-5
                          font-bold
                          text-ink
                        "
                      >

                        Send your message

                        <span
                          className="
                            transition-transform
                            duration-300
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                          "
                        >
                          <Send size={18} />
                        </span>

                      </motion.button>

                    </form>

                  </motion.div>
                ) : (

                  /* =================================================
                     SUCCESS
                  ================================================== */

                  <motion.div
                    key="success"
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    className="
                      flex
                      min-h-[550px]
                      flex-col
                      items-center
                      justify-center
                      text-center
                    "
                  >

                    <motion.div
                      initial={{
                        scale: 0,
                        rotate: -30,
                      }}
                      animate={{
                        scale: 1,
                        rotate: 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 160,
                        damping: 12,
                      }}
                      className="
                        grid
                        h-24
                        w-24
                        place-items-center
                        rounded-full
                        bg-cream
                        text-ink
                      "
                    >
                      <CheckCircle2 size={42} />
                    </motion.div>

                    <h3
                      className="
                        mt-8
                        text-5xl
                        font-black
                        tracking-[-.05em]
                      "
                    >
                      You're on our radar.
                    </h3>

                    <p
                      className="
                        mt-4
                        max-w-md
                        leading-7
                        text-white/45
                      "
                    >
                      Thanks for reaching out. We'll be in touch
                      soon.
                    </p>

                  </motion.div>
                )}

              </AnimatePresence>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}