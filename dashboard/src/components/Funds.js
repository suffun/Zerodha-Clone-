import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Grid,
  Box,
  Divider,
} from "@mui/material";

const Funds = () => {
  return (
    <Box sx={{ width: "100%" }}>
      {/* Top message and actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          mb: 3,
        }}
      >
        <Typography variant="subtitle1" sx={{ mr: 2 }}>
          Instant, zero-cost fund transfers with UPI
        </Typography>
        <Button
          variant="contained"
          color="success"
          sx={{ mr: 1 }}
          component={Link}
          to="#"
        >
          Add funds
        </Button>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="#"
        >
          Withdraw
        </Button>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} md={7}>
          <Card sx={{ mb: 2 }}>
            <CardHeader title="Equity" />
            <CardContent>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="body2">Available margin</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h6" color="primary">
                    4,043.10
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Used margin</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h6">3,757.30</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Available cash</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h6">4,043.10</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider sx={{ my: 1 }} />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Opening Balance</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>4,043.10</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Opening Balance</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>3736.40</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Payin</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>4064.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">SPAN</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Delivery margin</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Exposure</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Options premium</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider sx={{ my: 1 }} />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Collateral (Liquid funds)</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Collateral (Equity)</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Total Collateral</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography>0.00</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardHeader title="Commodity" />
            <CardContent>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                You don't have a commodity account
              </Typography>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to="#"
              >
                Open Account
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Funds;
