import React from "react";

/**
 * Under Construction / Scheduled Maintenance view for study.draa.in,
 * matching the draa.in maintenance page styling.
 */
export default function UnderConstructionPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#0b0c10",
        color: "#f0ede6",
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: "18%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(212, 163, 89, 0.12) 0%, rgba(11, 12, 16, 0) 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main Card */}
      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "680px",
          width: "100%",
          background: "rgba(18, 19, 24, 0.92)",
          border: "1px solid rgba(212, 163, 89, 0.25)",
          borderRadius: "20px",
          padding: "48px 40px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
          textAlign: "center",
        }}
      >
        {/* Status Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            background: "rgba(212, 163, 89, 0.12)",
            border: "1px solid rgba(212, 163, 89, 0.35)",
            borderRadius: "999px",
            color: "#e6b96d",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#e6b96d",
              display: "inline-block",
            }}
          />
          SCHEDULED MAINTENANCE
        </div>

        {/* Brand Subheading */}
        <div
          style={{
            color: "#d4a359",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          DRAA STUDY IN INDIA
        </div>

        {/* Main Heading */}
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: "16px",
            color: "#ffffff",
            letterSpacing: "-0.01em",
          }}
        >
          Website Under{" "}
          <em
            style={{
              fontStyle: "italic",
              color: "#d4a359",
              fontWeight: 700,
            }}
          >
            Construction
          </em>
        </h1>

        {/* Description */}
        <p
          style={{
            color: "#9e9a91",
            fontSize: "15px",
            lineHeight: 1.65,
            maxWidth: "520px",
            margin: "0 auto 32px",
            fontWeight: 400,
          }}
        >
          Our platform and services are currently undergoing scheduled upgrades.
          We will be back online shortly.
        </p>

        {/* Contact Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
            marginBottom: "30px",
          }}
        >
          <a
            href="mailto:draa.iit@gmail.com"
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              borderRadius: "12px",
              padding: "14px 24px",
              minWidth: "200px",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#d4a359",
                fontWeight: 600,
              }}
            >
              EMAIL US
            </span>
            <span
              style={{
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              draa.iit@gmail.com
            </span>
          </a>

          <a
            href="tel:+918076003728"
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              borderRadius: "12px",
              padding: "14px 24px",
              minWidth: "200px",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#d4a359",
                fontWeight: 600,
              }}
            >
              CALL US
            </span>
            <span
              style={{
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              080760 03728
            </span>
          </a>
        </div>

        {/* Office Location */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.025)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "12px",
            padding: "14px 20px",
            marginBottom: "30px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <span
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#d4a359",
              fontWeight: 600,
            }}
          >
            OFFICE LOCATION
          </span>
          <span
            style={{
              color: "#d6d2c9",
              fontSize: "13px",
              lineHeight: 1.5,
              fontWeight: 400,
            }}
          >
            Building no 1, 3rd floor, opp. Sapna cinema, above Bikanervala
            Community centre, D Block, East of Kailash, New Delhi, Delhi 110065
          </span>
        </div>

        {/* Reload Button */}
        <div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              background: "#d4a359",
              color: "#0c0d0f",
              border: "none",
              borderRadius: "10px",
              padding: "12px 28px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload Page
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: "24px",
          textAlign: "center",
          color: "#6d6961",
          fontSize: "12px",
        }}
      >
        &copy; 2026 DRAA (OPC) Private Limited. All rights reserved.
      </footer>
    </div>
  );
}
