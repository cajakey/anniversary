import { useState, useEffect } from "react";
import { gsap } from "gsap";
import HiddenSong from "./components/HiddenSong";

const messages = [
  "Hey, Lalab ❤️",
  "Crazy to think it’s already been a year, huh?",
  "Who would've thought a random Reddit message would lead to this 😆",
  "You almost ghosted me that time… remember? 👀",
  "Good thing you didn’t. I might’ve written a sad Reddit post instead 😂",
  "From strangers to something real, even miles apart.",
  "You’ve made the distance feel a little less lonely.",
  "You’re my calm, my chaos, and my favorite notification. 💬",
  "We talk every day, yet I still miss you right after we say good night. 💬💖",
  "One year down, forever to go, Lalab. 💕",
  "Ready for your surprise? 🎶",
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [showSong, setShowSong] = useState(false);
  const [visible, setVisible] = useState(true);

  // reset on render
  useEffect(() => {
    setIndex(0);
    setShowSong(false);
    setVisible(true);
  }, []);

  const handleTap = () => {
    if (showSong) return;

    gsap.to(".message", {
      opacity: 0,
      y: -10,
      duration: 0.4,
      onComplete: () => {
        if (index < messages.length - 1) {
          setIndex((prev) => prev + 1);
          gsap.fromTo(
            ".message",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          );
        } else {
          setShowSong(true);
        }
      },
    });
  };

  return (
    <div
      className="app-shell bg-roseSoft flex flex-col items-center justify-center text-center px-4 select-none"
      onClick={handleTap}
    >
      {!showSong ? (
        <>
          <h1 className="text-gray-500 text-sm uppercase tracking-wide mb-6">
            Tap on the screen
          </h1>
          <p className="message text-lg sm:text-xl font-medium text-gray-800 transition-all duration-500">
            {messages[index]}
          </p>
        </>
      ) : (
        <HiddenSong />
      )}
    </div>
  );
}
