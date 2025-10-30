import React, { Fragment } from "react";

import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function MergedLookupsDisplay({ merged_lookups }) {
  return (
    <Fragment>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Permissible Value</TableCell>
              <TableCell>Permissible Value Meaning</TableCell>
              <TableCell> Count</TableCell>
              <TableCell> % (all data)</TableCell>
              <TableCell>% (non-missing data)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {merged_lookups.map((row, i) => (
              <TableRow
                key={i}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell>{row.lookup_PV}</TableCell>
                <TableCell>{row.lookup_PVM}</TableCell>
                <TableCell>{row.lu_obs_n}</TableCell>
                <TableCell>{row.lu_obs_pct_miss}</TableCell>
                <TableCell>{row.lu_obs_pct}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Fragment>
  );
}

export default MergedLookupsDisplay;
