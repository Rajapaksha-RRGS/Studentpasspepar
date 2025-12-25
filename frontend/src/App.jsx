import React from "react";
import { Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
import NavBar from "./components/NavBar";
import Upload from "./pages/Upload";
import Browse from "./pages/Browse";
import Login from "./pages/Login";

export default function App() {
  return (
    <div>
      <NavBar />
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Container>
    </div>
  );
}
