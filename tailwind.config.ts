import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'header-blue': '#4A90E2',
        'sidebar-dark': '#212529',
        'sidebar-active': '#343A40',
        'sidebar-text': '#A0A5AB',
        'border-gray': '#DCDFE4',
        'border-light': '#EAECEF',
        'bg-light': '#F8F9FA',
      },
    },
  },
  plugins: [],
};
export default config;
