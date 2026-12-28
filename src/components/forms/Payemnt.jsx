import { Box, MenuItem, Select, Stack, Typography } from "@mui/material";
import React from "react";

const Payemnt = ({ handleChange, values }) => {
  return (
    <Stack
      alignSelf={"center"}
      sx={{ width: "100%", margin: "4rem 0" }}
      alignItems="center"
      spacing={2}
    >
      <Box>
        <label htmlFor="paymentType">Payment Method: </label>
        <Select
          id="paymentType"
          value={values.paymentType}
          onChange={handleChange}
          name="paymentType"
        >
          <MenuItem value="razorpay">Pay online (Card, UPI, Netbanking)</MenuItem>
          <MenuItem value="cod">Cash on Delivery</MenuItem>
        </Select>
      </Box>
      <Typography variant="body2" color="text.secondary" textAlign="center">
        {values.paymentType === "razorpay"
          ? "You will pay securely through Razorpay after you press Place order."
          : "Pay in cash when your order is delivered."}
      </Typography>
    </Stack>
  );
};

export default Payemnt;
