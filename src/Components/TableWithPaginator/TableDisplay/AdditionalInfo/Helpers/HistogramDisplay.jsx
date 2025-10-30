import React from "react";

import Card from "@mui/material/Card";

import CardContent from "@mui/material/CardContent";
import { Grid } from "@mui/material";

const HistogramDisplay = (link_to_histogram) => {
  return (
    <Card>
      <CardContent>
        <Grid
          container
          sx={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
            marginTop: 0.42,
          }}
        >
          <img src={link_to_histogram} width="500"></img>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default HistogramDisplay;
