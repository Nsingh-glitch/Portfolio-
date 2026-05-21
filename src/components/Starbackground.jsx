import { useEffect, useState } from "react";

// id, size, x, y, opacity, animationDuration
// id, size, x, y, delay, animationDuration

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);
  const [dusts, setDusts] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // detect theme changes
  useEffect(() => {
    const checkTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      setIsDarkMode(dark);
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isDarkMode) {
      setStars([]);
      setMeteors([]);
      setDusts([]);
      return;
    }

    // generate instantly
    generateStars();
    generateMeteors();
    generateDusts();

    // small delay helps React paint smoother
    requestAnimationFrame(() => {
      generateStars();
      generateMeteors();
      generateDusts();
    });

    const handleResize = () => {
      generateStars();
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [isDarkMode]);

  const generateStars = () => {
    const numberOfStars = Math.floor(
      (window.innerWidth * window.innerHeight) / 1000
    );

    const newStars = [];

    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,

        size:
          Math.random() > 0.97
            ? Math.random() * 2 + 2
            : Math.random() * 1.2 + 0.5,

        x: Math.random() * 100,
        y: Math.random() * 100,

        opacity: Math.random() * 0.5 + 0.3,

        minOpacity: Math.random() * 0.2,

        maxOpacity: Math.random() * 0.7 + 0.3,

        twinkle: Math.random() > 0.35,

        animationDuration: Math.random() * 4 + 2,

        animationDelay: Math.random() * 5,

        color: [
          "#ffffff",
          "#dbeafe",
          "#fde68a",
          "#f5d0fe",
          "#e0f2fe",
        ][Math.floor(Math.random() * 5)],
      });
    }

    setStars(newStars);
  };

  const generateMeteors = () => {
    const numberOfMeteors = 4;

    const newMeteors = [];

    for (let i = 0; i < numberOfMeteors; i++) {
      newMeteors.push({
        id: i,

        size: Math.random() * 2 + 1,

        x: Math.random() * 100,
        y: Math.random() * 20,

        delay: Math.random() * 15,

        animationDuration: Math.random() * 3 + 3,
      });
    }

    setMeteors(newMeteors);
  };

  const generateDusts = () => {
    const numberOfDusts = 3;

    const newDusts = [];

    for (let i = 0; i < numberOfDusts; i++) {
      newDusts.push({
        id: i,

        size: Math.random() * 0.5 + 0.5,

        x: Math.random() * 100,
        y: Math.random() * 30,

        opacity: Math.random() * 0.15 + 0.05,

        delay: Math.random() * 20,

        animationDuration: Math.random() * 2 + 2,

        blur: Math.random() * 2 + 1,
      });
    }

    setDusts(newDusts);
  };

  // completely hide background in light mode
  if (!isDarkMode) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`absolute rounded-full blur-[0.3px] ${
            star.twinkle ? "animate-twinkle" : ""
          }`}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,

            left: `${star.x}%`,
            top: `${star.y}%`,

            opacity: star.opacity,

            animationDuration: `${star.animationDuration}s`,
            animationDelay: `${star.animationDelay}s`,

            backgroundColor: star.color,

            boxShadow: `0 0 ${star.size * 2}px ${star.color}`,

            "--min-opacity": star.minOpacity,
            "--max-opacity": star.maxOpacity,
          }}
        />
      ))}

      {/* Meteors */}
      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor animate-meteor"
          style={{
            width: `${meteor.size * 50}px`,
            height: `${meteor.size * 2}px`,

            left: `${meteor.x}%`,
            top: `${meteor.y}%`,

            animationDelay: `-${meteor.delay}s`,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        />
      ))}

      {/* Dust particles */}
      {dusts.map((dust) => (
        <div
          key={dust.id}
          className="meteor animate-meteor"
          style={{
            width: `${dust.size * 1}px`,
            height: `${dust.size}px`,

            left: `${dust.x}%`,
            top: `${dust.y}%`,

            opacity: dust.opacity,

            filter: `blur(${dust.blur}px)`,

            animationDelay: `-${dust.delay}s`,
            animationDuration: `${dust.animationDuration}s`,
          }}
        />
      ))}
    </div>
  );
};