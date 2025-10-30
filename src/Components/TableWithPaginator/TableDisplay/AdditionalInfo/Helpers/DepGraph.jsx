import React from "react";

function DepGraph({ link_to_dep_graph }) {
  return (
    <a href={link_to_dep_graph} target="_blank" rel="noopener noreferrer">
      View Dependency Graph
    </a>
  );
}

export default DepGraph;
