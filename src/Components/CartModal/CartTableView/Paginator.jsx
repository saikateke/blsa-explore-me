import React, { Fragment, useState } from "react";

import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import TextField from "@mui/material/TextField";
import CloseIcon from "@mui/icons-material/Close";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import MoveDownIcon from "@mui/icons-material/MoveDown";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import CustomSnackbar from "../../CustomSnackbar";
import Menu from "../../TableWithPaginator/Paginator/Menu";
import PaginatorMenu from "./PaginatorMenu";



function Paginator({
  pageNumber,
  numPages,
  startIndex,
  endIndex,
  numItems,
  setPageNumber,
  setSnackbarMessage,
  openSnackbar,
  numResultsPerPage,
  setNumResultsPerPage
}) {
  // Is the "enter page number" feature showing?
  const [enterPageVisible, setEnterPageVisible] = useState(false);
  const [searchBoxValue, setSearchBoxValue] = useState(pageNumber.toString());

  // ---- Logic Helpers ----

  const handleFirstPageClick = () => {
    setPageNumber(1);
  };

  const handlePrevPageClick = (pageNumber) => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const handleNextPageClick = (pageNumber, numPages) => {
    if (pageNumber < numPages) {
      setPageNumber(pageNumber + 1);
    }
  };

  const handleLastPageClick = (numPages) => {
    setPageNumber(numPages);
  };

  const handleCloseClick = () => {
    setEnterPageVisible(false);
  };

  // ---- Jump-to Logic ----

  const handleSearchBoxValueChange = (e) => {
    const value = e.target.value;
    setSearchBoxValue(value);
  };

  const handleJumpClick = () => {
    // Validate searchBoxValue
    const isAnInteger = isPositiveInteger(searchBoxValue);
    if (!isAnInteger) {
      setSnackbarMessage("Not a valid page number.");
      openSnackbar();
      return null;
    }

    const requestedPageNumber = parseInt(searchBoxValue);
    const validRequest = requestedPageNumber <= numPages;

    if (validRequest) {
      if (requestedPageNumber !== pageNumber) {
        setPageNumber(requestedPageNumber);
        setSnackbarMessage(`Jumped to page ${requestedPageNumber}`);
        openSnackbar();
      }
    } else {
      setSnackbarMessage("Not a valid page number.");
      openSnackbar();
    }
  };

  const keyPress = (e) => {
    const searchBoxValue = e.target.value;

    const isAnInteger = isPositiveInteger(searchBoxValue);
    if (!isAnInteger) {
      if (e.keyCode === 13) {
        setSnackbarMessage("Not a valid page number.");
        openSnackbar();
      }
      return null;
    }

    const requestedPageNumber = parseInt(searchBoxValue);
    const validRequest = requestedPageNumber <= numPages;

    if (validRequest) {
      if (requestedPageNumber !== pageNumber) {
        if (e.keyCode === 13) {
          setPageNumber(requestedPageNumber);
          setSnackbarMessage(`Jumped to page ${requestedPageNumber}`);
          openSnackbar();
        }
      }
    }
  };

  // ---- Render Helpers ----

  const renderWhenEnterPageNumberVisible = () => {
    return (
      <Stack spacing={5} direction="row">
        <Tooltip title="Return to original pagination menu">
          <IconButton
            variant="text"
            onClick={() => {
              handleCloseClick();
            }}
          >
            <CloseIcon />
          </IconButton>
        </Tooltip>
        <Box
          sx={{
            "& > :not(style)": { m: 1, width: "7ch", height: "1ch" },
          }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="outlined-basic"
            variant="outlined"
            sx={{
              "& > :not(style)": { width: "7ch", height: "3ch" },
            }}
            value={searchBoxValue}
            onChange={handleSearchBoxValueChange}
            autoFocus
            onKeyDown={keyPress}
          />
        </Box>
        <Tooltip title="Jump to entered page number">
          <IconButton
            variant="text"
            onClick={() => {
              handleJumpClick();
            }}
          >
            <MoveDownIcon />
          </IconButton>
        </Tooltip>
      </Stack>
    );
  };

  const renderWhenEnterPageNumberNotVisible = () => {
    return (
      <Stack spacing={0} direction="row">
        <IconButton
          variant="text"
          disabled={pageNumber === 1}
          onClick={() => {
            handleFirstPageClick();
          }}
        >
          <KeyboardDoubleArrowLeftIcon />
        </IconButton>
        <IconButton
          variant="text"
          disabled={pageNumber === 1}
          onClick={() => {
            handlePrevPageClick(pageNumber);
          }}
        >
          <NavigateBeforeIcon />
        </IconButton>
        <Button
          variant="text"
          onClick={() => {
            setEnterPageVisible(true);
            setSearchBoxValue(pageNumber);
          }}
        >
          {pageNumber}
        </Button>

        <IconButton
          variant="text"
          disabled={pageNumber === numPages}
          onClick={() => {
            handleNextPageClick(pageNumber, numPages);
          }}
        >
          <NavigateNextIcon />{" "}
        </IconButton>
        <IconButton
          variant="text"
          disabled={pageNumber === numPages}
          onClick={() => {
            handleLastPageClick(numPages);
          }}
        >
          <KeyboardDoubleArrowRightIcon />
        </IconButton>
      </Stack>
    );
  };

  return (
    <Fragment>
      <Grid
        item
        xs={3}
        sx={{
          marginTop: 1,
        }}
      ></Grid>
      <Grid
        item
        xs={3}
        sx={{
          marginTop: 1.85,
        }}
      >
        <PaginatorMenu numResultsPerPage={numResultsPerPage} setNumResultsPerPage={setNumResultsPerPage} />
      </Grid>
      <Grid
        item
        xs={2}
        sx={{
          marginTop: 1,
        }}
      >
        <Box
          sx={{
            marginTop: 1.68,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Typography>
            {startIndex}-{Math.min(endIndex, numItems)} of {numItems}
          </Typography>
        </Box>
      </Grid>
      <Grid
        item
        xs={4}
        sx={{
          marginTop: 1.4,
        }}
      >
        <Box
          sx={{
            marginTop: 0.3,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {enterPageVisible
            ? renderWhenEnterPageNumberVisible()
            : renderWhenEnterPageNumberNotVisible()}
        </Box>
      </Grid>
      <CustomSnackbar />
    </Fragment>
  );
}

export default Paginator;

// ---- Helper ----

function isPositiveInteger(str) {
  if (typeof str !== "string") {
    return false;
  }

  const num = Number(str);
  return Number.isInteger(num) && num > 0;
}
