"use client";
import dynamic from "next/dynamic";

const CubeField = dynamic(() => import("./CubeField"), { ssr: false });

export default function CubeScene(props) {
  return <CubeField {...props} />;
}
