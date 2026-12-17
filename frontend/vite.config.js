import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

function copyCertificatesToNptelPaths() {
  return {
    name: "copy-certificates-to-nptel-paths",
    closeBundle() {
      const certsDir = path.resolve(import.meta.dirname, "public/certificates");
      const distDir = path.resolve(import.meta.dirname, "dist");
      if (!fs.existsSync(certsDir)) return;

      for (const file of fs.readdirSync(certsDir)) {
        if (!file.toLowerCase().endsWith(".pdf")) continue;
        const rollNo = file.replace(/\.pdf$/i, "");
        const match = rollNo.match(/^[A-Za-z]+(\d{2})([A-Za-z]+\d+)/);
        const session = match ? `NOC${match[1]}` : "NOC26";
        const courseCode = match
          ? `noc${match[1]}-${match[2].toLowerCase()}`
          : "noc26-ma110";

        const targetDir = path.join(
          distDir,
          "content",
          "noc",
          session,
          "SEM2",
          "Ecertificates",
          "106",
          courseCode,
          "Course"
        );
        fs.mkdirSync(targetDir, { recursive: true });
        fs.copyFileSync(
          path.join(certsDir, file),
          path.join(targetDir, `${rollNo}.pdf`)
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyCertificatesToNptelPaths()],
});
