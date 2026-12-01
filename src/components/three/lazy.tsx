"use client";
import dynamic from "next/dynamic";

/** Code-split 3D: three.js and the scenes load only when a Stage mounts them. */
export const IntroScene = dynamic(() => import("./western").then((m) => m.IntroScene), { ssr: false });
export const EditionScene = dynamic(() => import("./western").then((m) => m.EditionScene), { ssr: false });
export const ExplodedScene = dynamic(() => import("./western").then((m) => m.ExplodedScene), { ssr: false });
export const ClosingScene = dynamic(() => import("./western").then((m) => m.ClosingScene), { ssr: false });
export const RenderScene = dynamic(() => import("./western").then((m) => m.RenderScene), { ssr: false });
export const ReceptorScene = dynamic(() => import("./ReceptorScene").then((m) => m.ReceptorScene), { ssr: false });
