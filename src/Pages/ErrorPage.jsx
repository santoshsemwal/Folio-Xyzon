import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  console.error("Route error:", error);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#050505",
      color: "#e8e4de",
      fontFamily: "'Syne', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      textAlign: "center"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500&display=swap');
      `}</style>

      <div style={{ maxWidth: "500px" }}>
        <div style={{
          fontSize: "4rem",
          fontWeight: 900,
          marginBottom: "1rem",
          color: "#c8f135"
        }}>
          ⚠️
        </div>

        <h1 style={{
          fontSize: "2rem",
          fontWeight: 900,
          marginBottom: "0.5rem",
          letterSpacing: "-0.03em"
        }}>
          Oops! Portfolio Not Found
        </h1>

        <p style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.9rem",
          color: "#7a7a7a",
          marginBottom: "2rem",
          lineHeight: 1.6
        }}>
          The portfolio you're looking for doesn't exist or couldn't be loaded. 
          The portfolio ID may be invalid or the portfolio has been deleted.
        </p>

        {error?.status && (
          <p style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.75rem",
            color: "#3a3a3a",
            marginBottom: "2rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em"
          }}>
            Error: {error.status} {error.statusText || ""}
          </p>
        )}

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link
            to="/"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontWeight: 500,
              fontSize: "0.85rem",
              background: "#c8f135",
              color: "#050505",
              padding: "0.75rem 1.5rem",
              borderRadius: "6px",
              textDecoration: "none",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => e.target.style.background = "#d4f54e"}
            onMouseLeave={e => e.target.style.background = "#c8f135"}
          >
            Back to Home
          </Link>

          <Link
            to="/PortfolioBuilder"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontWeight: 500,
              fontSize: "0.85rem",
              background: "transparent",
              color: "#c8f135",
              padding: "0.75rem 1.5rem",
              borderRadius: "6px",
              textDecoration: "none",
              border: "1.5px solid #c8f135",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => {
              e.target.style.background = "#c8f13515";
              e.target.style.borderColor = "#d4f54e";
            }}
            onMouseLeave={e => {
              e.target.style.background = "transparent";
              e.target.style.borderColor = "#c8f135";
            }}
          >
            Create Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
