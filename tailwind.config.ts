import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        marine: "#06162A",
        foam: "#EEF6FF",
        electric: "#59F2C3",
        canal: "#0C2A47"
      },
      letterSpacing: {
        hero: "-0.04em"
      }
    },
  },
  plugins: [],
};

export default config;
