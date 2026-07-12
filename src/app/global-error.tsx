"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Global Error]", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "420px", padding: "24px" }}>
          <h1
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              margin: "0 0 12px",
            }}
          >
            Critical Error
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#8c8c8c",
              lineHeight: 1.6,
              margin: "0 0 24px",
            }}
          >
            A critical error occurred and the application could not recover.
            Please try refreshing the page.
          </p>
          {error.digest && (
            <p
              style={{
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#666",
                margin: "0 0 24px",
              }}
            >
              Error ID: {error.digest}
            </p>
          )}
          <button
            onClick={reset}
            style={{
              padding: "10px 24px",
              fontSize: "14px",
              fontWeight: 500,
              backgroundColor: "#ededed",
              color: "#0a0a0a",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
