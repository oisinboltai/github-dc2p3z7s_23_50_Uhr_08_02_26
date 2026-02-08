import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const webhookUrl = env.VITE_N8N_WEBHOOK_URL;

  const proxy =
    webhookUrl && webhookUrl.startsWith("http")
      ? {
          "/api/n8n-webhook": {
            target: new URL(webhookUrl).origin,
            changeOrigin: true,
            rewrite: () => new URL(webhookUrl).pathname,
          },
        }
      : undefined;

  return {
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
};
});
