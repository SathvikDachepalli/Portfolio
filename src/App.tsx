import React from "react";
import { MotionConfig } from "framer-motion";
import Portfolio from "./Portfolio";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Portfolio />
    </MotionConfig>
  );
}
