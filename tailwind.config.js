export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        roseSoft: "#fff1f2",
        roseAccent: "#ff6b81",
      },
      keyframes: {
        floatSlow: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
          "100%": { transform: "translateY(0px)" },
        },
      },
      animation: {
        floatSlow: "floatSlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
