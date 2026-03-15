"use client";

import { useEffect, useRef } from "react";

export default function CursorEffect() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;

    if (!cursor || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.style.left = mouseX + "px";
      cursor.style.top = mouseY + "px";
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";

      requestAnimationFrame(animateRing);
    };

    animateRing();
    document.addEventListener("mousemove", moveCursor);

    const interactiveEls = document.querySelectorAll(
      "a, button, .project-card, .skill-chip"
    );

    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "6px";
        cursor.style.height = "6px";
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.opacity = "1";
      });

      el.addEventListener("mouseleave", () => {
        cursor.style.width = "10px";
        cursor.style.height = "10px";
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.opacity = "0.6";
      });
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>
      <div id="cursorRing" ref={ringRef}></div>
    </>
  );
}