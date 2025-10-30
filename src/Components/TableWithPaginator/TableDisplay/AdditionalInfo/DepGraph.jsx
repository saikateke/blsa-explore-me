import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";

function DepGraph({ link_to_dep_graph }) {
  const [svgData, setSvgData] = useState(null);

  useEffect(() => {
    fetch(link_to_dep_graph)
      .then((response) => response.text())
      .then((data) => {
        // Parse the SVG data, add preserveAspectRatio and replace the width and height
        const parser = new DOMParser();
        const svg = parser.parseFromString(
          data,
          "image/svg+xml"
        ).documentElement;
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.removeAttribute("width");
        svg.removeAttribute("height");

        setSvgData({ __html: svg.outerHTML });
      });
  }, []);

  return svgData ? (
    <Box sx={{ width: "100%" }}>
      <div dangerouslySetInnerHTML={svgData} />{" "}
    </Box>
  ) : null;
}

export default DepGraph;
