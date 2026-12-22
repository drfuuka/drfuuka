import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The stickman's face, half-lidded, on the yellow of the first scene. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFC629", borderRadius: 14 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <ellipse cx="32" cy="34" rx="20" ry="22" fill="#fff" stroke="#17111F" strokeWidth="5" />
          <path d="M12 28C12 10 26 6 34 8c10-2 20 6 18 20-8-10-28-10-40 0z" fill="#17111F" />
          <path d="M22 34h9v5a4.500 4.500 0 0 1-9 0zM36 34h9v5a4.500 4.500 0 0 1-9 0z" fill="#17111F" />
          <path d="M28 48q6 4 10-1" fill="none" stroke="#17111F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size
  );
}
