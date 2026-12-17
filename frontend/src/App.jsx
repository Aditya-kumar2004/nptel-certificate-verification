import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import "./App.css";

const DEFAULT_ROLL_NO = "NPTE26MA110S1437301873";
const DEFAULT_SEM = "SEM2";
const DEFAULT_FOLDER_ID = "106";

function extractCourseDetails(rollNo = "") {
  const match = rollNo.match(/^[A-Za-z]+(\d{2})([A-Za-z]+\d+)/);
  if (!match) {
    return {
      session: "NOC26",
      courseCode: "noc26-ma110",
    };
  }

  const [, year, course] = match;
  return {
    session: `NOC${year}`,
    courseCode: `noc${year}-${course.toLowerCase()}`,
  };
}

function CertificatePage() {
  const { rollNo = "" } = useParams();
  const { session, courseCode } = extractCourseDetails(rollNo);
  const pdfHref = `/content/noc/${session}/${DEFAULT_SEM}/Ecertificates/${DEFAULT_FOLDER_ID}/${courseCode}/Course/${rollNo}.pdf`;

  useEffect(() => {
    document.title = rollNo ? `NPTEL Certificate ${rollNo}` : "NPTEL Certificate";
  }, [rollNo]);

  return (
    <main className="page">
      <a
        href={pdfHref}
        target="_blank"
        rel="noopener noreferrer"
        className="certificate-button"
      >
        Course Certificate
      </a>
    </main>
  );
}

function CertificatePdfViewer({ rollNo }) {
  const pdfUrl = `/certificates/${rollNo}.pdf`;
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function verifyPdf() {
      try {
        let response = await fetch(pdfUrl, {
          method: "HEAD",
          signal: controller.signal,
        });
        if (response.status === 405) {
          response = await fetch(pdfUrl, { signal: controller.signal });
        }
        const contentType =
          response.headers.get("content-type")?.toLowerCase() ?? "";
        setStatus(
          response.ok && contentType.includes("application/pdf")
            ? "ready"
            : "missing"
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          setStatus("missing");
        }
      }
    }

    verifyPdf();
    return () => controller.abort();
  }, [pdfUrl]);

  if (status === "ready") {
    return (
      <main className="page">
        <iframe
          src={pdfUrl}
          title={`${rollNo}.pdf`}
          style={{
            width: "100%",
            height: "100dvh",
            border: "none",
            display: "block",
            backgroundColor: "#525659",
          }}
        />
      </main>
    );
  }

  if (status === "missing") {
    return (
      <main className="page">
        <p
          style={{
            color: "#ffffff",
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: "18px",
          }}
        >
          Certificate not found.
        </p>
      </main>
    );
  }

  return <main className="page" />;
}

function CertificatePdfPage() {
  const { rollNo = "" } = useParams();
  return <CertificatePdfViewer key={rollNo} rollNo={rollNo} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/noc/E_Certificate/:rollNo" element={<CertificatePage />} />
        <Route
          path="/content/noc/:session/:sem/Ecertificates/:folderId/:courseCode/Course/:rollNo.pdf"
          element={<CertificatePdfPage />}
        />
        <Route
          path="*"
          element={
            <Navigate to={`/noc/E_Certificate/${DEFAULT_ROLL_NO}`} replace />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
