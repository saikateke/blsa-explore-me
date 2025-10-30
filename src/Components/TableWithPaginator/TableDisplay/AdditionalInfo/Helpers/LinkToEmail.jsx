import React from "react";

import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Link from "@mui/material/Link";

const LinkToEmail = (stringIsEmail, display, i) => {
  const [full, title, url] = stringIsEmail;
  return (
    <TableRow
      key={i}
      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
    >
      <TableCell>
        <b>{display}</b>
      </TableCell>

      <TableCell>
        {title} (
        <Link href={`mailto:${url}`} variant="body2">
          {url}
        </Link>
        )
      </TableCell>
    </TableRow>
  );
};

export default LinkToEmail;
