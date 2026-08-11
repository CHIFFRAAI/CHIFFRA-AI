"use client";

import { useEffect, useState } from "react";

export default function Typewriter() {
  const firstLine = "DECODE YOUR NUMBERS";
  const secondLine = "GROW YOUR REVENUE";

  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");

  useEffect(() => {
    let i = 0;

    const firstTimer = setInterval(() => {
      if (i < firstLine.length) {
        setLine1(firstLine.slice(0, i + 1));
        i++;
      } else {
        clearInterval(firstTimer);

        let j = 0;

        const secondTimer = setInterval(() => {
          if (j < secondLine.length) {
            setLine2(secondLine.slice(0, j + 1));
            j++;
          } else {
            clearInterval(secondTimer);
          }
        }, 60);
      }
    }, 60);

    return () => clearInterval(firstTimer);
  }, []);

  return (
    <div className="hero-text">
      <p className="line1">
        {line1}
      </p>

      <p className="line2">
        {line2}
        <span className="cursor">|</span>
      </p>
    </div>
  );
}