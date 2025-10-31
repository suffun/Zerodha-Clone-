import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableHead, TableBody, TableRow, TableCell,
  Card, CardContent, Typography, Grid, Chip, CircularProgress, Alert, Box
} from "@mui/material";
import {VerticalGraph }from "./VerticalGraph"; // Import your chart component

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3002/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load holdings data.");
        setLoading(false);
      });
  }, []);

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Calculations (sample, adapt to your real data)
  let totalInvestment = allHoldings.reduce((sum, s) => sum + (s.avg * s.qty), 0);
  let curValue = allHoldings.reduce((sum, s) => sum + (s.price * s.qty), 0);
  let pl = curValue - totalInvestment;
  let plPercent = totalInvestment ? ((pl / totalInvestment) * 100).toFixed(2) : "0.00";

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      <Typography variant="h5" mb={2}>Holdings ({allHoldings.length})</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Instrument</TableCell>
            <TableCell>Qty.</TableCell>
            <TableCell>Avg. cost</TableCell>
            <TableCell>LTP</TableCell>
            <TableCell>Cur. val</TableCell>
            <TableCell>P&L</TableCell>
            <TableCell>Net chg.</TableCell>
            <TableCell>Day chg.</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allHoldings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            return (
              <TableRow key={index}>
                <TableCell>{stock.name}</TableCell>
                <TableCell>{stock.qty}</TableCell>
                <TableCell>{stock.avg.toFixed(2)}</TableCell>
                <TableCell>{stock.price.toFixed(2)}</TableCell>
                <TableCell>{curValue.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip
                    label={(curValue - stock.avg * stock.qty).toFixed(2)}
                    color={isProfit ? "success" : "error"}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={stock.net}
                    color={isProfit ? "success" : "error"}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={stock.day}
                    color={stock.isLoss ? "error" : "success"}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <Grid container spacing={2} mt={3}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Total investment</Typography>
              <Typography variant="h6">{totalInvestment.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">Current value</Typography>
              <Typography variant="h6">{curValue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="caption" color="textSecondary">P&amp;L</Typography>
              <Chip
                label={`${pl.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${plPercent}%)`}
                color={pl >= 0 ? "success" : "error"}
                size="medium"
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box my={4}>
        <VerticalGraph data={data} />
      </Box>
    </Box>
  );
};

export default Holdings;
