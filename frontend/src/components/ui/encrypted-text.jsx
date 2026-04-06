import { useEffect, useState } from "react";

export function EncryptedText({
  text,
  revealDelayMs = 50,
  encryptedClassName = "",
  revealedClassName = "",
}) {
  const [displayText, setDisplayText] = useState("");
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  useEffect(() => {
    let iteration = 0;

    const interval = setInterval(() => {
      const updated = text
        .split("")
        .map((char, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      setDisplayText(updated);

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 2;
    }, revealDelayMs);

    return () => clearInterval(interval);
  }, [text, revealDelayMs]);

  return (
    <span className={displayText === text ? revealedClassName : encryptedClassName}>
      {displayText}
    </span>
  );
}