// src/Home.tsx
import { Typography, Box } from "@mui/material";

function Home() {
  return (
    <Box p={3}>
      <Typography variant="h4">Welcome to Budget Tracker</Typography>
      <Typography variant="body1">
        Use this app to track your incomes and expenses.
      </Typography>
    </Box>
  );
}

export default Home;
