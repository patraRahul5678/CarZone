import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backendUrl = (env.VITE_API_BASE_URL || "http://localhost:5001").replace(/\/api$/, "");

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "html-env-inject",
        transformIndexHtml(html) {
          return html.replace(/__BACKEND_URL__/g, backendUrl);
        },
      },
    ],
    server: {
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || "http://localhost:5001",
          changeOrigin: true,
        },
        '/uploads': {
          target: 'http://localhost:5001',
          changeOrigin: true,
        },
      },
    },
  };
});
