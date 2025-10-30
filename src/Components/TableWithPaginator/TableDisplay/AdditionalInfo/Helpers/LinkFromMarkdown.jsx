import React from "react";

import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Link from "@mui/material/Link";

const LinkFromMarkdown = (stringIsHyperlink, display, i) => {
  const [full, title, url] = stringIsHyperlink;
  return (
    <TableRow
      key={i}
      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
    >
      <TableCell>
        <b>{display}</b>
      </TableCell>

      <TableCell>
        {" "}
        <Link href={url} variant="body2" target="_blank" rel="noreferrer">
          {title}
        </Link>
      </TableCell>
    </TableRow>
  );
};

export default LinkFromMarkdown;
