import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

function generateStaticCertificatePaths() {
  return {
    name: "generate-static-certificate-paths",
    closeBundle() {
      const certsDir = path.resolve(import.meta.dirname, "public/certificates");
      const distDir = path.resolve(import.meta.dirname, "dist");
      const builtIndexHtml = path.join(distDir, "index.html");
      if (!fs.existsSync(certsDir) || !fs.existsSync(builtIndexHtml)) return;

      for (const file of fs.readdirSync(certsDir)) {
        if (!file.toLowerCase().endsWith(".pdf")) continue;
        const rollNo = file.replace(/\.pdf$/i, "");

        // 1. Create static route /noc/E_Certificate/<rollNo>/index.html for direct/Incognito visits
        const certPageDir = path.join(distDir, "noc", "E_Certificate", rollNo);
        fs.mkdirSync(certPageDir, { recursive: true });
        fs.copyFileSync(builtIndexHtml, path.join(certPageDir, "index.html"));

        // 2. Copy PDF to exact /content/noc/... path
        const match = rollNo.match(/^[A-Za-z]+(\d{2})([A-Za-z]+\d+)/);
        const session = match ? `NOC${match[1]}` : "NOC26";
        const courseCode = match
          ? `noc${match[1]}-${match[2].toLowerCase()}`
          : "noc26-ma110";

        const pdfTargetDir = path.join(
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
        fs.mkdirSync(pdfTargetDir, { recursive: true });
        fs.copyFileSync(
          path.join(certsDir, file),
          path.join(pdfTargetDir, `${rollNo}.pdf`)
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), generateStaticCertificatePaths()],
});
