/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: "tw-",
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        "gray-400": "#374151",
      },

      keyframes: {
        "rotate-center": {
          "0%": {
            "-webkit-transform": "rotate(0)",
            transform: "rotate(0)",
          },
          "100%": {
            "-webkit-transform": "rotate(360deg);",
            transform: "rotate(360deg);",
          },
        },

        "scale-up-image": {
          "0%": {
            "-webkit-transform": "scale(1)",
            transform: "scale(1)",
          },
          "100%": {
            "-webkit-transform": "scale(1.1)",
            transform: "scale(1.1)",
          },
        },

         "scale-down-image": {
          "0%": {
            "-webkit-transform": "scale(1.1)",
            transform: "scale(1.1)",
          },
          "100%": {
            "-webkit-transform": "scale(1)",
            transform: "scale(1)",
          },
        },
      },

      animation: {
        "spin-slow": "spin 4s linear infinite",
        "rotate-center": "rotate-center 8s linear infinite",
        "scale-up-image": "scale-up-image 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both",
        "scale-down-image": "scale-down-image 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both"
      },
    },
  },
  plugins: [],
};
