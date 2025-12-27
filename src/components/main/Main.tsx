"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import data from "@/backend/backend.json";

const Main = () => {
  const scrollRef = useRef(null);
  console.log(data);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  const sunOpacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);
  const sunScaleOut = useTransform(scrollYProgress, [0.7, 0.8], [1, 0]);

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
        {data.options.map((el, i) => {
          return (
            <div className="w-screen h-screen" key={i}>
              <motion.div
                style={{
                  rotate: earthRotate,
                  y: orbitY,
                }}
                className="bg-transparent w-100 h-200 absolute top-[0%] left-[38%]"
              >
                <motion.div
                  style={{ opacity: sunOpacity, scale: sunScaleOut }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Image src="/тз/sun.png" alt="sun" width={220} height={220} />
                </motion.div>

                <motion.div
                  style={{
                    top: earthCenterY,
                    left: earthCenterX,
                    y: earthY,
                    scale: earthScale,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative">
                    <div className="w-14 h-14 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 fixed rounded-full rotate-12">
                      {Array.from({ length: 12 }, (_, i) => {
                        const total = 12;
                        const radius = 34;

                        const angle = (i / total) * 2 * Math.PI - Math.PI / 2;

                        const x = radius * Math.cos(angle);
                        const y = radius * Math.sin(angle);

                        const numberOpacity = useTransform(
                          scrollYProgress,
                          [0.9 + i * 0.008, 0.9 + (i + 1) * 0.008],
                          [0, 1]
                        );

                        return (
                          <motion.span
                            key={i}
                            className="
    absolute
    flex items-center justify-center
    bg-white
    border border-[#ffffff]
    text-black font-semibold
    shadow-sm
  "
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
                              lineHeight: "16px",
                              textAlign: "center",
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

                    <motion.div
                      style={{ opacity: autumnOpacity }}
                      className="absolute top-0 right-0"
                    >
                      <Image
                        src="/тз/autumn.png"
                        alt="autumn"
                        width={50}
                        height={50}
                      />
                      <motion.span
                        className="absolute top-[-10%] left-[35%] text-[3px]"
                        style={{ opacity: autumnTextOpacity }}
                      >
                        Autumn
                      </motion.span>
                    </motion.div>
                    <motion.div
                      style={{ opacity: winterOpacity }}
                      className="absolute top-0 left-0"
                    >
                      <Image
                        src="/тз/winter.png"
                        alt="winter"
                        width={50}
                        height={50}
                      />
                      <motion.span
                        className="absolute top-[-10%] left-[35%] text-[3px]"
                        style={{ opacity: winterTextOpacity }}
                      >
                        Winter
                      </motion.span>
                    </motion.div>

                    <motion.div
                      style={{ opacity: springOpacity }}
                      className="absolute bottom-0 right-0"
                    >
                      <Image
                        src="/тз/spring.png"
                        alt="spring"
                        width={50}
                        height={50}
                      />
                      <motion.span
                        className="absolute top-[-10%] left-[35%] text-[3px]"
                        style={{ opacity: springTextOpacity }}
                      >
                        Spring
                      </motion.span>
                    </motion.div>

                    <motion.div
                      style={{ opacity: summerOpacity }}
                      className="absolute bottom-0 left-0"
                    >
                      <Image
                        src="/тз/summer.png"
                        alt="summer"
                        width={50}
                        height={50}
                      />
                      <motion.span
                        className="absolute top-[-10%] left-[35%] text-[3px]"
                        style={{ opacity: summerTextOpacity }}
                      >
                        Summer
                      </motion.span>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Main;
