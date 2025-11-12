/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary": "#dde8f3",
        "background-light": "#f6f7f8",
        "background-dark": "#14191e",
        "accent": "#8AB4F8",
        "accent-dark": "#6a9eec",
        "text-light": "#4F4F4F",
        "text-dark": "#E0E0E0",
        "subtle-light": "#5d7389",
        "subtle-dark": "#a0a7b0",
        "border-light": "#d5dbe2",
        "border-dark": "#3a4048",
      },
    },
  },
  plugins: [],
}
