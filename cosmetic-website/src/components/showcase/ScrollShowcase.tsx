"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ShowcaseStage, { type StageProps } from "./ShowcaseStage";
import StoryStacked from "./StoryStacked";

type Props = Omit<StageProps, "progress"> & { heightVh?: number };

// Large screens: a pinned two-column story that follows the scroll.
// Phones and tablets: a calm stacked layout (no scroll pinning).
export default function ScrollShowcase({ heightVh = 300, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <section
        ref={ref}
        style={{ height: `${heightVh}vh` }}
        className="relative hidden lg:block"
      >
        <div className="sticky top-0 h-svh w-full">
          <ShowcaseStage progress={scrollYProgress} {...rest} />
        </div>
      </section>
      <div className="lg:hidden">
        <StoryStacked {...rest} />
      </div>
    </>
  );
}