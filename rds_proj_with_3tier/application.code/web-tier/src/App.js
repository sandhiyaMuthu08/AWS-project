
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Menu from "./components/Menu";
import DatabaseDemo from "./components/DatabaseDemo";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/db" element={<DatabaseDemo />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
