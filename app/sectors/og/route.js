import { ImageResponse } from "next/og";
import React from "react";

const h = React.createElement;

export const dynamic = "force-static";

export function GET() {
  const sectors = [
    ["Residential", "Homes & housing societies"],
    ["Commercial", "Businesses & institutions"],
    ["Industrial", "Factories & facilities"],
  ];

  return new ImageResponse(
    h("div", {
      style: {
        width: "100%", height: "100%", display: "flex",
        flexDirection: "column", justifyContent: "space-between",
        background: "#fff8f1", color: "#182230",
        padding: "54px 60px", borderTop: "12px solid #e87500",
      },
    },
      h("div", { style: { display: "flex", fontSize: 27, fontWeight: 700, color: "#ad4a00" } },
        "AMC SERVICES PRIVATE LIMITED"),
      h("div", { style: { display: "flex", flexDirection: "column" } },
        h("div", { style: { display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.1 } }, "AMC services across sectors"),
        h("div", { style: { display: "flex", fontSize: 30, color: "#64748b", marginTop: 18 } }, "One trusted maintenance partner in Mumbai & Navi Mumbai")
      ),
      h("div", { style: { display: "flex", gap: 18 } },
        ...sectors.map(([name, desc]) =>
          h("div", { key: name, style: {
            display: "flex", flexDirection: "column", justifyContent: "center",
            width: 348, height: 150, background: "#ffffff", border: "2px solid #f3d3b6",
            borderRadius: 18, padding: 22,
          } },
            h("div", { style: { display: "flex", fontSize: 32, color: "#b85309", fontWeight: 700 } }, name),
            h("div", { style: { display: "flex", fontSize: 20, marginTop: 12, color: "#475569" } }, desc)
          )
        )
      ),
      h("div", { style: { display: "flex", fontSize: 22, color: "#475569" } }, "amc.liaisonbank.com/sectors")
    ),
    { width: 1200, height: 630 }
  );
}
