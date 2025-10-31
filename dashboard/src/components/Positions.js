import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  CircularProgress, Alert, Chip, Typography, Box
} from "@mui/material";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3002/allPositions")
      .then((res) => {
        setAllPositions(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch positions.");
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box sx={{ width: "100%", mt: 2 }}>
      <Typography variant="h5" mb={2}>
        Positions ({allPositions.length})
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell>Instrument</TableCell>
            <TableCell>Qty.</TableCell>
            <TableCell>Avg.</TableCell>
            <TableCell>LTP</TableCell>
            <TableCell>P&amp;L</TableCell>
            <TableCell>Chg.</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allPositions.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;

            return (
              <TableRow key={index}>
                <TableCell>{stock.product}</TableCell>
                <TableCell>{stock.name}</TableCell>
                <TableCell>{stock.qty}</TableCell>
                <TableCell>{stock.avg.toFixed(2)}</TableCell>
                <TableCell>{stock.price.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip
                    label={(curValue - stock.avg * stock.qty).toFixed(2)}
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
    </Box>
  );
};

export default Positions;

