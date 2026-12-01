"use client";
import dynamic from "next/dynamic";

/** Code-split 3D: three.js and the scenes load only when a Stage mounts them. */
export const HeroScene = dynamic(() => import("./flagship").then((m) => m.HeroScene), { ssr: false });
export const ConfigScene = dynamic(() => import("./flagship").then((m) => m.ConfigScene), { ssr: false });
export const InsideScene = dynamic(() => import("./flagship").then((m) => m.InsideScene), { ssr: false });
export const RenderScene = dynamic(() => import("./flagship").then((m) => m.RenderScene), { ssr: false });
export const ReceptorScene = dynamic(() => import("./ReceptorScene").then((m) => m.ReceptorScene), { ssr: false });
