import React, { Fragment } from "react";

import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function LuObsDisplay({ lu_obs }) {
  return (
    <Fragment>
      <Typography variant="h6">Observed Lookups</Typography>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Permissible Value</TableCell>
              <TableCell> Count</TableCell>
              <TableCell> Count divided by number of rows in data</TableCell>
              <TableCell>
                {" "}
                Count divided by number of rows with an observed value for this
                variable
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lu_obs.map((row, i) => (
              <TableRow
                key={i}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell>{row.lu_obs_pv}</TableCell>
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

export default LuObsDisplay;
