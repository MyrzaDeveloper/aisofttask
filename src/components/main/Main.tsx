"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import data from "@/backend/backend.json";

const TOTAL_NUMBERS = 12;
const RADIUS = 34;

const Main = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  /* ===== SUN ===== */
  const sunOpacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);
  const sunScaleOut = useTransform(scrollYProgress, [0.7, 0.8], [1, 0]);

  /* ===== EARTH ===== */
  const earthY = useTransform(scrollYProgress, [0.25, 0.4], [-300, 0]);
  const earthRotate = useTransform(scrollYProgress, [0.4, 0.6], [0, 360]);
  const earthScale = useTransform(scrollYProgress, [0.7, 0.9], [1, 6]);
  const orbitY = useTransform(scrollYProgress, [0.7, 0.9], [0, 80]);

  const earthCenterX = useTransform(
    scrollYProgress,
    [0.7, 0.9],
    ["48%", "50%"]
  );
  const earthCenterY = useTransform(
    scrollYProgress,
    [0.7, 0.9],
    ["26%", "40%"]
  );

  /* ===== SEASONS ===== */
  const autumnOpacity = useTransform(scrollYProgress, [0.9, 0.93], [0, 1]);
  const winterOpacity = useTransform(scrollYProgress, [0.93, 0.96], [0, 1]);
  const springOpacity = useTransform(scrollYProgress, [0.96, 0.99], [0, 1]);
  const summerOpacity = useTransform(scrollYProgress, [0.99, 1], [0, 1]);

  const fade = (start: number, end: number) =>
    useTransform(scrollYProgress, [start, end], [1, 0]);

  const autumnTextOpacity = fade(0.88, 0.96);
  const winterTextOpacity = fade(0.92, 0.99);
  const springTextOpacity = fade(0.95, 1);
  const summerTextOpacity = fade(0.97, 1);

  return (
    <>
      <div ref={scrollRef} className="h-[600vh]" />

      <section
        className="fixed inset-0 overflow-hidden"
        style={{
          backgroundImage: "url(/тз/background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {data.options.map((_, index) => (
          <div key={index} className="w-screen h-screen">
            <motion.div
              className="absolute top-[0%] left-[38%] w-100 h-200"
              style={{ rotate: earthRotate, y: orbitY }}
            >
              {/* ===== SUN ===== */}
              <motion.div
                style={{ opacity: sunOpacity, scale: sunScaleOut }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Image src="/тз/sun.png" alt="sun" width={220} height={220} />
              </motion.div>

              {/* ===== EARTH SYSTEM ===== */}
              <motion.div
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  top: earthCenterY,
                  left: earthCenterX,
                  y: earthY,
                  scale: earthScale,
                }}
              >
                <div className="relative">
                  {/* ===== NUMBERS ===== */}
                  <div className="fixed w-14 h-14 rotate-12">
                    {Array.from({ length: TOTAL_NUMBERS }).map((_, i) => {
                      const angle =
                        (i / TOTAL_NUMBERS) * Math.PI * 2 - Math.PI / 2;

                      const x = RADIUS * Math.cos(angle);
                      const y = RADIUS * Math.sin(angle);

                      const numberOpacity = useTransform(
                        scrollYProgress,
                        [0.9 + i * 0.008, 0.9 + (i + 1) * 0.008],
                        [0, 1]
                      );

                      return (
                        <motion.span
                          key={i}
                          className="absolute flex items-center justify-center bg-white border text-black font-semibold shadow-sm"
                          style={{
                            left: "50%",
                            top: "50%",
                            transform: `
                              translate(-50%, -50%)
                              translate(${x}px, ${y}px)
                            `,
                            opacity: numberOpacity,
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            fontSize: "7px",
                          }}
                        >
                          {i === 0 ? 12 : i}
                        </motion.span>
                      );
                    })}
                  </div>

                  <Image
                    src="/тз/earth.png"
                    alt="earth"
                    width={50}
                    height={50}
                  />

                  {/* ===== SEASONS ===== */}
                  <Season
                    src="/тз/autumn.png"
                    label="Autumn"
                    opacity={autumnOpacity}
                    textOpacity={autumnTextOpacity}
                    className="top-0 right-0"
                  />
                  <Season
                    src="/тз/winter.png"
                    label="Winter"
                    opacity={winterOpacity}
                    textOpacity={winterTextOpacity}
                    className="top-0 left-0"
                  />
                  <Season
                    src="/тз/spring.png"
                    label="Spring"
                    opacity={springOpacity}
                    textOpacity={springTextOpacity}
                    className="bottom-0 right-0"
                  />
                  <Season
                    src="/тз/summer.png"
                    label="Summer"
                    opacity={summerOpacity}
                    textOpacity={summerTextOpacity}
                    className="bottom-0 left-0"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </section>
    </>
  );
};

const Season = ({ src, label, opacity, textOpacity, className }: any) => (
  <motion.div style={{ opacity }} className={`absolute ${className}`}>
    <Image src={src} alt={label} width={50} height={50} />
    <motion.span
      style={{ opacity: textOpacity }}
      className="absolute top-[-10%] left-[35%] text-[3px]"
    >
      {label}
    </motion.span>
  </motion.div>
);

export default Main;
