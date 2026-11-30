import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Runs the Express API inside the Vite dev and preview servers,
// so one command (npm run dev) starts the whole site.
function apiServer() {
  const attach = async (server) => {
    const { default: app } = await import("./server/app.js");
    server.middlewares.use((req, res, next) => (req.url.startsWith("/api") ? app(req, res, next) : next()));
  };
  return { name: "portfolio-api", configureServer: attach, configurePreviewServer: attach };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiServer()],
});
