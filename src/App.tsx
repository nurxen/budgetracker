// src/App.tsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Box } from "@mui/material";
import BudgetTracker from "./BudgetTracker";
import Home from "./Home";
import Statistics from "./Statistics";
import type { BudgetItem } from "./types";

function App() {
  const [items, setItems] = useState<BudgetItem[]>([]);

  return (
    <Router>
      {/* Barra de navegación */}
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/tracker">Budget Tracker</Button>
          <Button color="inherit" component={Link} to="/statistics">Statistics</Button>
        </Toolbar>
      </AppBar>

      {/* Contenido */}
      <Box>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<BudgetTracker items={items} setItems={setItems} />} />
          <Route path="/statistics" element={<Statistics items={items} />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
