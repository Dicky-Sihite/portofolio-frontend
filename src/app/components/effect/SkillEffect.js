"use client";

import { useEffect } from "react";

export default function SkillEffect() {

  useEffect(() => {

    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {

          entry.target.querySelectorAll(".skill-fill").forEach((fill) => {
            const targetWidth = fill.dataset.width;

            fill.style.transform = `scaleX(${targetWidth})`;
            fill.classList.add("animate");

          });

        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll(".skills-grid").forEach((grid) => {
      skillObserver.observe(grid);
    });

  }, []);

  return null;

}