"use client";
import Spline from "@splinetool/react-spline/next";

export default function SplineScene() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Spline scene="https://prod.spline.design/P1jo8omHYjNvmLCo/scene.splinecode" />
    </div>
  );
}
