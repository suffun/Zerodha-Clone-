import React from "react";
import { Box, Typography, Card, CardContent, Divider, Grid, Chip } from "@mui/material";

const Summary = () => {
  return (
    <Box
      sx={{
        maxWidth: 900,       // Wider
        minHeight: 1.3 * 380, // 1.3x of a typical card height (adjust as needed)
        mx: "auto",
        mt: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card sx={{ width: "100%", height: "100%", mb: 4 }}>
        <CardContent sx={{ height: "100%" }}>
          <Typography variant="h6" gutterBottom>
            Hi, User!
          </Typography>
          <Divider sx={{ mb: 1 }} />
          {/* Equity section */}
          <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
            Equity
          </Typography>
          <Grid container alignItems="center" spacing={4}>
            <Grid item xs={12} sm={6}>
              <Typography variant="h4" color="primary" fontWeight={300}>
                3.74k
              </Typography>
              <Typography color="textSecondary">Margin available</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                Margins used: <Chip label="0" size="small" color="default" sx={{ ml: 1, mr: 2 }} />
              </Typography>
              <Typography>
                Opening balance: <Chip label="3.74k" size="small" color="primary" sx={{ ml: 1 }} />
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my: 2 }} />
          {/* Holdings section */}
          <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
            Holdings (13)
          </Typography>
          <Grid container alignItems="center" spacing={4}>
            <Grid item xs={12} sm={6}>
              <Typography variant="h4" sx={{ color: "#48c237", fontWeight: 300 }}>
                1.55k <small style={{ fontSize: "1rem", color: "#48c237" }}>+5.20%</small>
              </Typography>
              <Typography color="textSecondary">P&amp;L</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                Current Value: <Chip label="31.43k" size="small" color="success" sx={{ ml: 1, mr: 2 }} />
              </Typography>
              <Typography>
                Investment: <Chip label="29.88k" size="small" color="info" sx={{ ml: 1 }} />
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Summary;
