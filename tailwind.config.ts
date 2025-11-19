import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f6b827",      // Honey Yellow - accent color, buttons, headers
        secondary: "#f87d08",    // Solar Orange - accent for alerts
        accent: "#8dba30",       // Apple Green - positive elements
        forest: "#617b47",       // Forest Green - backgrounds, secondary sections
        beige: "#abba6a",        // Soft Beige - backgrounds, secondary text
      },
      fontFamily: {
        montserrat: ["Montserrat", ...fontFamily.sans],
        opensans: ["Open Sans", ...fontFamily.sans],
      },
    },
  },
  plugins: [],
};
export default config;
