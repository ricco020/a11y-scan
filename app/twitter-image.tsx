import { ImageResponse } from "next/og";
export const alt = "Site Access Check: free WCAG 2.2 accessibility scan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const rows: [string, string, string][] = [
  ["critical", "Form field has no label", "#b42318"],
  ["serious", "Text contrast 2.9:1, needs 4.5:1", "#c2410c"],
  ["moderate", "Link text 'click here' unclear", "#a16207"],
];
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1f33", color: "#f4f7fa", padding: 64 }}>
        <div style={{ display: "flex", fontSize: 34, color: "#7dd3fc" }}>Site Access Check</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Free WCAG 2.2 accessibility scan</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 20, color: "#cbd5e1" }}>axe-core in a real browser. No account. EAA, BFSG, ADA.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {rows.map(([sev, msg, c]) => (
            <div key={sev} style={{ display: "flex", alignItems: "center", fontSize: 28, marginTop: 10, background: "#12304d", borderRadius: 10, padding: "10px 20px" }}>
              <div style={{ display: "flex", width: 150, color: c === "#b42318" ? "#fca5a5" : c === "#c2410c" ? "#fdba74" : "#fde68a" }}>{sev}</div>
              <div style={{ display: "flex" }}>{msg}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
