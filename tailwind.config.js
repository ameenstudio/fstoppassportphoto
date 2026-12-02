// Build the site's CSS with:  npx tailwindcss@3 -i src/input.css -o styles.css --minify
// Re-run it after adding new Tailwind classes to any page.
module.exports = {
  content: ["./*.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: "#FFFFFF",
        border: "#E5E7EB",
        muted: "#71717A",
        dark: "#111111",
        primary: "#000000"
      },
      fontFamily: {
        sans: ["Geist", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")]
};
