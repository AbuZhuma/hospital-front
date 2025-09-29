"use client";
import { useState, useEffect } from "react";

type DeviceType = "mobile" | "tablet" | "desktop";

export function useMedia() {
  const getDeviceType = (width: number): DeviceType => {
    if (width <= 480) return "mobile";
    if (width <= 1024) return "tablet";
    return "desktop";
  };

  const [width, setWidth] = useState<number>(1024);
  const [type, setType] = useState<DeviceType>("desktop");

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setWidth(w);
      setType(getDeviceType(w));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { width, type };
}
