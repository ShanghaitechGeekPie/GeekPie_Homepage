"use client";

import { Globe } from "@/components/magicui/globe";
import { Particles } from "@/components/magicui/particles";
import { COBEOptions } from "cobe";

import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 1,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 6000,
  mapBrightness: 1.2,
  opacity: 0.9,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [31.1794, 121.5906], size: 0.12 }, // Shanghai / ShanghaiTech
    { location: [39.9042, 116.4074], size: 0.08 }, // Beijing
    { location: [37.4275, -122.1697], size: 0.1 }, // Bay Area (Stanford / UCB)
    { location: [40.102, -88.2272], size: 0.08 }, // UIUC
    { location: [43.6629, -79.3957], size: 0.08 }, // Toronto
    { location: [40.7128, -74.006], size: 0.08 }, // New York
    { location: [42.278, -83.7382], size: 0.06 }, // Ann Arbor (UMich)
    { location: [22.3193, 114.1694], size: 0.07 }, // Hong Kong
    { location: [56.3398, -2.7967], size: 0.05 }, // St Andrews
    { location: [48.1351, 11.582], size: 0.05 }, // Munich
    { location: [35.6762, 139.6503], size: 0.06 }, // Tokyo
  ],
};

export default function Universe() {
  const { resolvedTheme } = useTheme();
  const [color, setColor] = useState("#ffffff");

  useEffect(() => {
    setColor(resolvedTheme === "dark" ? "#ffffff" : "#000000");
  }, [resolvedTheme]);

  const globeConfig = useMemo<COBEOptions>(
    () => ({
      ...GLOBE_CONFIG,
      ...(resolvedTheme === "dark"
        ? {
            baseColor: [0x3c / 0xff, 0x3c / 0xff, 0x3c / 0xff],
            markerColor: [1, 1, 1],
            glowColor: [1, 1, 1],
            diffuse: 2.2,
            dark: 1,
            mapBrightness: 10,
          }
        : {}),
    }),
    [resolvedTheme],
  );

  return (
    <>
      <Particles
        className="absolute inset-0 z-0"
        quantity={30}
        ease={80}
        vx={1}
        size={0.8}
        color={color}
      />
      <Particles
        className="absolute inset-0 -z-20 opacity-50"
        quantity={10}
        ease={80}
        vx={-1}
        size={0.4}
        color={color}
      />
      <Globe
        className="mt-[70vh] lg:mt-40 mr-auto lg:mr-0 -z-10 max-w-2/3"
        config={globeConfig}
      />
    </>
  );
}
