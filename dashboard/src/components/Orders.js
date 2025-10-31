import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

const Orders = () => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "75vh" }}>
      <Card sx={{ minWidth: 350, boxShadow: 4, textAlign: "center", py: 4 }}>
        <CardContent>
          <ReceiptLongIcon color="action" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            You haven't placed any orders today
          </Typography>
          <Button
            component={Link}
            to="/"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Get started
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Orders;
