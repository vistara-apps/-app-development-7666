/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(222 47% 45%)",
        accent: "hsl(10 80% 55%)",
        bg: "hsl(210 36% 96%)",
        surface: "hsl(0 0% 100%)",
        muted: "hsl(210 40% 90%)",
        border: "hsl(210 40% 92%)",
        destructive: "hsl(358 77% 54%)",
        ring: "hsl(222 77% 54%)",
        secondary: "hsl(210 40% 68%)",
        input: "hsl(210 40% 96%)",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        xxl: "32px",
      },
      boxShadow: {
        sm: "0 1px 2px 0 hsla(0,0%,0%,0.05)",
        md: "0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)",
        lg: "0 10px 15px -3px hsla(0,0%,0%,0.1), 0 4px 6px -4px hsla(0,0%,0%,0.1)",
        card: "0 8px 24px hsla(0, 0%, 0%, 0.12)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)",
        "slide-up": "slideUp 0.4s cubic-bezier(0.22,1,0.36,1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
}