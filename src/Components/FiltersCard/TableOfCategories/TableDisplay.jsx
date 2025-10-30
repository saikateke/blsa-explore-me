import React, { useEffect } from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";

import { useSelector, useDispatch } from "react-redux";

import TableHeadCell from "./TableHeadCell";

function TableDisplay({
  categoricalColumn,
  categoricalColumnDisplay,
  sortedData,
  sortColumn,
  sortDescending,
  setSortColumn,
  setSortDescending,
  searchString,
  setFilteredDataLength,
}) {
  const dispatch = useDispatch();
  const selectedCheckboxes = useSelector((state) => state.selectedCheckboxes);
  const advancedSearchOn = useSelector((state) => state.advancedSearchOn);

  const filteredData = sortedData.filter((datum) =>
    String(datum[categoricalColumn])
      .toLowerCase()
      .includes(searchString.toLowerCase())
  );

  useEffect(() => {
    setFilteredDataLength(filteredData.length);
  }, []);

  let headerForSearchColumn;

  if (advancedSearchOn) {
    headerForSearchColumn = "Matching Advanced Search";
  } else {
    headerForSearchColumn = "Matching Overall Search";
  }

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 440 }}>
      <Table size="small" stickyHeader aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell></TableCell>
            <TableCell>
              <TableHeadCell
                columnName={categoricalColumn}
                columnDisplayName={categoricalColumnDisplay}
                sortColumn={sortColumn}
                sortDescending={sortDescending}
                setSortColumn={setSortColumn}
                setSortDescending={setSortDescending}
              ></TableHeadCell>
            </TableCell>
            <TableCell>
              <TableHeadCell
                columnName={"variables"}
                columnDisplayName={"Variables"}
                sortColumn={sortColumn}
                sortDescending={sortDescending}
                setSortColumn={setSortColumn}
                setSortDescending={setSortDescending}
              ></TableHeadCell>
            </TableCell>
            <TableCell>
              <TableHeadCell
                columnName={"matchingSearch"}
                columnDisplayName={headerForSearchColumn}
                sortColumn={sortColumn}
                sortDescending={sortDescending}
                setSortColumn={setSortColumn}
                setSortDescending={setSortDescending}
              ></TableHeadCell>
            </TableCell>
            <TableCell>
              <TableHeadCell
                columnName={"matchingCheckboxes"}
                columnDisplayName={"Matching Checkboxes"}
                sortColumn={sortColumn}
                sortDescending={sortDescending}
                setSortColumn={setSortColumn}
                setSortDescending={setSortDescending}
              ></TableHeadCell>
            </TableCell>
            <TableCell>
              <TableHeadCell
                columnName={"matchingBoth"}
                columnDisplayName={"Matching Both"}
                sortColumn={sortColumn}
                sortDescending={sortDescending}
                setSortColumn={setSortColumn}
                setSortDescending={setSortDescending}
              ></TableHeadCell>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.map((row, i) => {
            const category = row[categoricalColumn];
            const checkboxIsSelected = !!selectedCheckboxes.find(
              (checkbox) =>
                checkbox["categoricalColumn"] === categoricalColumn &&
                checkbox["category"] === category
            );
            return (
              <TableRow
                key={i}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:nth-of-type(odd)": {
                    backgroundColor: "#f5f5f5",
                  },
                }}
              >
                <TableCell>
                  <Checkbox
                    size="small"
                    sx={{ width: 10, height: 10 }}
                    checked={checkboxIsSelected}
                    onChange={() => {
                      dispatch({
                        type: "HANDLE_TOGGLE_CHECKBOX",
                        payload: { categoricalColumn, category },
                      });

                      dispatch({
                        type: "UPDATE_FILTERED_IDS_BASED_ON_CHECKBOX",
                      });

                      dispatch({
                        type: "UPDATE_FILTERED_DATA",
                      });
                      dispatch({
                        type: "SET_PAGE_NUMBER",
                        payload: 1,
                      });
                    }}
                    inputProps={{ "aria-label": "controlled" }}
                  />
                </TableCell>
                <TableCell>{row[categoricalColumn]}</TableCell>

                <TableCell>{row["variables"]}</TableCell>
                <TableCell>{row["matchingSearch"]}</TableCell>
                <TableCell>{row["matchingCheckboxes"]}</TableCell>
                <TableCell>{row["matchingBoth"]}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableDisplay;
