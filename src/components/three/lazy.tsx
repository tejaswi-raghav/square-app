"use client";
import dynamic from "next/dynamic";

/** Code-split 3D: three.js and the scenes load only when a Stage mounts them. */
export const HeroScene = dynamic(() => import("./scenes").then((m) => m.HeroScene), { ssr: false });
export const ShowcaseScene = dynamic(() => import("./scenes").then((m) => m.ShowcaseScene), { ssr: false });
export const ExplodedStudio = dynamic(() => import("./scenes").then((m) => m.ExplodedStudio), { ssr: false });
export const ClosingScene = dynamic(() => import("./scenes").then((m) => m.ClosingScene), { ssr: false });
export const ReceptorScene = dynamic(() => import("./ReceptorScene").then((m) => m.ReceptorScene), { ssr: false });
export const WorldsScene = dynamic(() => import("./Worlds").then((m) => m.WorldsScene), { ssr: false });
