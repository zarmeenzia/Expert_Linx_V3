"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Layers3,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const root = useRef<HTMLElement>(null);

  const discover = useRef<HTMLDivElement>(null);
  const connect = useRef<HTMLDivElement>(null);
  const transform = useRef<HTMLDivElement>(null);

  const line = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  const discoverDot = useRef<HTMLDivElement>(null);
  const connectDot = useRef<HTMLDivElement>(null);
  const transformDot = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        /*
        =====================================================
        INITIAL STATES
        =====================================================
        */

        gsap.set(discover.current, {
          x: -280,
          y: 80,
          opacity: 0,
          scale: 0.72,
          rotate: -8,
        });

        gsap.set(connect.current, {
          x: 280,
          y: 100,
          opacity: 0,
          scale: 0.72,
          rotate: 8,
        });

        gsap.set(transform.current, {
          y: 180,
          opacity: 0,
          scale: 0.7,
          rotate: 4,
        });

        gsap.set(line.current, {
          scaleX: 0,
        });

        gsap.set(progress.current, {
          width: "0%",
        });

        gsap.set(discoverDot.current, {
          scale: 0,
          opacity: 0,
        });

        gsap.set(connectDot.current, {
          scale: 0,
          opacity: 0,
        });

        gsap.set(transformDot.current, {
          scale: 0,
          opacity: 0,
        });

        /*
        =====================================================
        MAIN SCROLL TIMELINE
        =====================================================
        */

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=2200",
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
          },
        });

        /*
        =====================================================
        PHASE 1
        DISCOVER ENTERS
        =====================================================
        */

        tl.to(discover.current, {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        tl.to(
          discoverDot.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(2)",
          },
          "<0.3"
        );

        /*
        =====================================================
        PHASE 2
        CONNECT ENTERS
        =====================================================
        */

        tl.to(
          connect.current,
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "+=0.3"
        );

        tl.to(
          connectDot.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(2)",
          },
          "<0.25"
        );

        /*
        =====================================================
        CONNECTING LINE
        =====================================================
        */

        tl.to(
          line.current,
          {
            scaleX: 1,
            duration: 1,
            ease: "power2.inOut",
          },
          "<0.15"
        );

        /*
        =====================================================
        BOTH CARDS MOVE TOWARDS CENTER
        =====================================================
        */

        tl.to(
          discover.current,
          {
            x: -110,
            y: -30,
            scale: 0.86,
            rotate: -4,
            duration: 1,
            ease: "power2.inOut",
          },
          "+=0.2"
        );

        tl.to(
          connect.current,
          {
            x: 110,
            y: -30,
            scale: 0.86,
            rotate: 4,
            duration: 1,
            ease: "power2.inOut",
          },
          "<"
        );

        /*
        =====================================================
        TRANSFORM ENTERS CENTER
        =====================================================
        */

        tl.to(
          transform.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.45"
        );

        tl.to(
          transformDot.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "back.out(2)",
          },
          "<0.2"
        );

        /*
        =====================================================
        DISCOVER + CONNECT MOVE OUT
        =====================================================
        */

        tl.to(
          discover.current,
          {
            x: -220,
            y: 80,
            scale: 0.62,
            opacity: 0.22,
            rotate: -7,
            duration: 1,
            ease: "power2.inOut",
          },
          "+=0.25"
        );

        tl.to(
          connect.current,
          {
            x: 220,
            y: 80,
            scale: 0.62,
            opacity: 0.22,
            rotate: 7,
            duration: 1,
            ease: "power2.inOut",
          },
          "<"
        );

        /*
        =====================================================
        PROGRESS BAR
        =====================================================
        */

        tl.to(
          progress.current,
          {
            width: "100%",
            duration: 1.4,
            ease: "power2.out",
          },
          "-=0.5"
        );

        /*
        =====================================================
        TRANSFORMATION CARD FINAL MOMENT
        =====================================================
        */

        tl.to(
          transform.current,
          {
            scale: 1.05,
            duration: 0.55,
            ease: "power2.out",
          }
        );

        tl.to(
          transform.current,
          {
            scale: 1,
            duration: 0.55,
            ease: "power2.inOut",
          }
        );

        /*
        =====================================================
        FINAL GLOW
        =====================================================
        */

        tl.to(
          transform.current,
          {
            boxShadow:
              "0 30px 120px rgba(110,75,87,.42)",
            duration: 0.8,
            ease: "power2.out",
          }
        );
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="journey"
      className="relative min-h-screen overflow-hidden bg-ink px-5 py-20 text-cream md:px-10"
    >
      {/* =====================================================
          BACKGROUND GRID
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div
          className="
            absolute inset-0
            bg-[linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)]
            bg-[size:70px_70px]
          "
        />
      </div>

      {/* =====================================================
          CENTER GLOW
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[550px]
          w-[550px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-plum/20
          blur-[130px]
        "
      />

      {/* Secondary glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-[15%]
          top-[30%]
          h-64
          w-64
          rounded-full
          bg-blush/10
          blur-[100px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-[10%]
          bottom-[20%]
          h-72
          w-72
          rounded-full
          bg-blue/10
          blur-[100px]
        "
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-between">

        {/* ===================================================
            HEADER
        ==================================================== */}

        <div className="relative z-30">

          <p className="text-xs font-bold uppercase tracking-[.22em] text-cream/50">
            02 / The journey
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-black leading-[.92] tracking-[-.055em] md:text-8xl">
            From complexity
            <br />

            <span className="text-sand">
              to clarity.
            </span>
          </h2>

          <p className="mt-7 max-w-lg leading-7 text-cream/60">
            We turn disconnected Microsoft tools into one connected
            business ecosystem — from discovery to transformation.
          </p>
        </div>

        {/* ===================================================
            JOURNEY VISUAL
        ==================================================== */}

        <div className="absolute inset-0 flex items-center justify-center">

          {/* =================================================
              JOURNEY LINE
          ================================================== */}

          <div
            ref={line}
            className="
              absolute
              left-1/2
              top-1/2
              hidden
              h-px
              w-[520px]
              origin-left
              -translate-x-1/2
              bg-gradient-to-r
              from-blush/20
              via-cream/50
              to-blue/20
              md:block
            "
          />

          {/* =================================================
              DISCOVER DOT
          ================================================== */}

          <div
            ref={discoverDot}
            className="
              absolute
              left-[23%]
              top-1/2
              z-10
              hidden
              h-3
              w-3
              rounded-full
              bg-blush
              shadow-[0_0_25px_rgba(232,216,211,.8)]
              md:block
            "
          />

          {/* =================================================
              CONNECT DOT
          ================================================== */}

          <div
            ref={connectDot}
            className="
              absolute
              right-[23%]
              top-1/2
              z-10
              hidden
              h-3
              w-3
              rounded-full
              bg-blue
              shadow-[0_0_25px_rgba(220,227,239,.8)]
              md:block
            "
          />

          {/* =================================================
              TRANSFORM DOT
          ================================================== */}

          <div
            ref={transformDot}
            className="
              absolute
              left-1/2
              top-1/2
              z-30
              hidden
              h-4
              w-4
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-sand
              shadow-[0_0_35px_rgba(243,229,214,.9)]
              md:block
            "
          />

          {/* =================================================
              DISCOVER CARD
          ================================================== */}

          <div
            ref={discover}
            className="
              absolute
              left-[8%]
              top-[42%]
              hidden
              w-64
              rounded-[2rem]
              border
              border-white/10
              bg-white/[0.07]
              p-6
              backdrop-blur-xl
              shadow-[0_20px_80px_rgba(0,0,0,.15)]
              md:block
            "
          >

            <div className="flex items-center justify-between">

              <div className="grid h-10 w-10 place-items-center rounded-full bg-blush/20">
                <Users size={18} />
              </div>

              <span className="text-xs font-bold text-cream/40">
                01
              </span>

            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-widest text-cream/40">
              Discover
            </p>

            <h3 className="mt-2 text-2xl font-black">
              Understand
              <br />
              the business.
            </h3>

            <p className="mt-3 text-sm leading-6 text-cream/50">
              Identify needs, challenges and the right Microsoft
              solutions.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-sand">
              <Sparkles size={14} />
              Strategy
            </div>

          </div>

          {/* =================================================
              CONNECT CARD
          ================================================== */}

          <div
            ref={connect}
            className="
              absolute
              right-[8%]
              top-[38%]
              hidden
              w-64
              rounded-[2rem]
              border
              border-white/10
              bg-white/[0.07]
              p-6
              backdrop-blur-xl
              shadow-[0_20px_80px_rgba(0,0,0,.15)]
              md:block
            "
          >

            <div className="flex items-center justify-between">

              <div className="grid h-10 w-10 place-items-center rounded-full bg-blue/20">
                <Layers3 size={18} />
              </div>

              <span className="text-xs font-bold text-cream/40">
                02
              </span>

            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-widest text-cream/40">
              Connect
            </p>

            <h3 className="mt-2 text-2xl font-black">
              Bring
              <br />
              everything together.
            </h3>

            <p className="mt-3 text-sm leading-6 text-cream/50">
              Connect Dynamics, Power Platform and Microsoft 365.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-sand">
              <Cloud size={14} />
              Ecosystem
            </div>

          </div>

          {/* =================================================
              TRANSFORM CARD
          ================================================== */}

          <div
            ref={transform}
            className="
              absolute
              left-1/2
              top-1/2
              z-20
              hidden
              w-[290px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-[2.2rem]
              bg-cream
              p-7
              text-ink
              shadow-[0_30px_100px_rgba(0,0,0,.35)]
              md:block
              md:w-[360px]
            "
          >

            <div className="flex items-center justify-between">

              <div className="grid h-11 w-11 place-items-center rounded-full bg-plum text-cream">
                <Zap size={19} />
              </div>

              <span className="text-xs font-bold text-muted">
                03
              </span>

            </div>

            <p className="mt-10 text-xs font-bold uppercase tracking-widest text-muted">
              Transform
            </p>

            <h3 className="mt-2 text-3xl font-black tracking-tight">
              Make technology
              <br />
              work for you.
            </h3>

            <p className="mt-4 text-sm leading-6 text-muted">
              A connected Microsoft ecosystem designed around
              your actual business.
            </p>

            {/* =================================================
                PROGRESS
            ================================================== */}

            <div className="mt-7">

              <div className="mb-2 flex justify-between text-xs font-bold">
                <span>Transformation</span>
                <span>100%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-ink/10">

                <div
                  ref={progress}
                  className="h-full w-0 rounded-full bg-plum"
                />

              </div>

            </div>

            <div className="mt-7 flex items-center gap-2 text-xs font-bold text-plum">
              <CheckCircle2 size={15} />
              Ready to scale
            </div>

          </div>

          {/* =================================================
              MOBILE CARD
          ================================================== */}

          <div
            className="
              absolute
              left-1/2
              top-[54%]
              w-full
              max-w-sm
              -translate-x-1/2
              rounded-[2rem]
              bg-cream
              p-6
              text-ink
              shadow-[0_25px_80px_rgba(0,0,0,.3)]
              md:hidden
            "
          >

            <div className="flex items-center justify-between">

              <div className="grid h-10 w-10 place-items-center rounded-full bg-plum text-cream">
                <Zap size={18} />
              </div>

              <span className="text-xs font-bold text-muted">
                03
              </span>

            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-widest text-muted">
              Transform
            </p>

            <h3 className="mt-2 text-2xl font-black">
              Make technology work for you.
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted">
              A connected Microsoft ecosystem designed around
              your actual business.
            </p>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full w-full rounded-full bg-plum" />
            </div>

          </div>

        </div>

        {/* ===================================================
            BOTTOM JOURNEY LABELS
        ==================================================== */}

        <div className="relative z-10 grid gap-3 text-sm text-cream/70 md:grid-cols-3">

          <div className="flex items-center gap-3">
            <CheckCircle2 size={17} />
            <span>Discover</span>
          </div>

          <div className="flex items-center gap-3 md:justify-center">
            <ArrowRight size={17} />
            <span>Connect</span>
          </div>

          <div className="flex items-center gap-3 md:justify-end">
            <CheckCircle2 size={17} />
            <span>Transform</span>
          </div>

        </div>

      </div>
    </section>
  );
}