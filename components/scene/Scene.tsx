/**
 * @file Multi-section 3D scene layout for shirt detail pages.
 *
 * Composes three sections:
 * 1. First section — per-shirt studio model (pinned, scroll-animated)
 * 2. Second section — rotating shirt with marquee text (behind first)
 * 3. Third section — reflective floor + video + CTA (below first)
 *
 * Registers GSAP's ScrollTrigger plugin at module scope.
 */

import { View } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { type ShirtType } from "@/lib/constants/textures";
import { FirstWhiteModel } from "@/components/models/FirstWhiteModel";
import { FirstGrayModel } from "@/components/models/FirstGrayModel";
import { FirstSportModel } from "@/components/models/FirstSportModel";
import { SecondModel } from "@/components/models/SecondModel";
import ThirdModel from "@/components/models/ThirdModel";

// Register ScrollTrigger once at module scope
gsap.registerPlugin(ScrollTrigger);

interface SceneProps {
  /** Which shirt variant to render */
  shirtType: ShirtType;
}

/** Maps shirt type to the correct first-section model component */
const FIRST_MODEL_MAP: Record<ShirtType, React.FC> = {
  white: FirstWhiteModel,
  gray: FirstGrayModel,
  sport: FirstSportModel,
};

/**
 * Orchestrates the three-section 3D layout for a shirt detail page.
 *
 * The sections are deliberately layered:
 * - First section is `position: relative` at the top, pinned by ScrollTrigger
 * - Second section is `position: absolute` behind everything (`-z-10`)
 * - Third section is `position: absolute` placed at 500vh for scroll reveal
 */
const Scene = ({ shirtType }: SceneProps) => {
  const FirstModel = FIRST_MODEL_MAP[shirtType];

  return (
    <main className="min-h-screen">
      {/* Section 1: Per-shirt studio environment (pinned during scroll) */}
      <section id="first-section" className="h-screen">
        <View className="w-dvw h-dvh">
          <FirstModel />
        </View>
      </section>

      {/* Section 3: Reflective floor + video (placed far below for scroll distance) */}
      <section
        id="third-section"
        className="absolute left-0 top-[500vh] h-screen"
      >
        <View className="w-dvw h-dvh">
          <ThirdModel shirtType={shirtType} />
        </View>
      </section>

      {/* Section 2: Scrolling shirt (layered behind section 1) */}
      <section
        id="second-section"
        className="absolute inset-0 -z-10 h-screen"
      >
        <View className="w-dvw h-dvh">
          <SecondModel shirtType={shirtType} />
        </View>
      </section>
    </main>
  );
};

export default Scene;
