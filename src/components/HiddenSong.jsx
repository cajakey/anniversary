import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HiddenSong() {
  const containerRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
    );

    // Create floating hearts
    const hearts = Array.from({ length: 10 }).map(() => {
      const el = document.createElement("div");
      el.className = "heart";
      el.textContent = "❤️";
      el.style.position = "fixed";
      el.style.left = `${Math.random() * 100}vw`;
      el.style.bottom = "-20px";
      el.style.fontSize = `${Math.random() * 24 + 16}px`;
      el.style.opacity = 0.8;
      document.body.appendChild(el);

      gsap.to(el, {
        y: -window.innerHeight - 100,
        x: `+=${Math.random() * 100 - 50}`,
        duration: 6 + Math.random() * 3,
        ease: "sine.inOut",
        repeat: -1,
        delay: Math.random() * 2,
        onRepeat: () => {
          el.style.left = `${Math.random() * 100}vw`;
        },
      });

      return el;
    });

    return () => hearts.forEach((el) => el.remove());
  }, []);

  return (
    <div
      ref={containerRef}
      className="glass dark:bg-slate-800/60 dark:text-gray-100 p-8 rounded-2xl max-w-sm text-center shadow-lg relative z-10"
    >
      <p className="text-lg mb-4">This one’s for you</p>
      <iframe
        className="rounded-xl w-full"
        height="80"
        src="https://open.spotify.com/embed/track/3AJwUDP919kvQ9QcozQPxg?utm_source=generator"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
}
