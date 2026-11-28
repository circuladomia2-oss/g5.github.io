
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve("index.html"),
        welcome: resolve("pages/welcome.html"),
        login: resolve("pages/login.html"),
        signup: resolve("pages/signup.html"),
        dashboard: resolve("pages/dashboard.html"),
        messageScanner: resolve("pages/message-scanner.html"),
        urlScanner: resolve("pages/url-scanner.html"),
        senderAnalysis: resolve("pages/sender-analysis.html")
      }
    }
  }
});
