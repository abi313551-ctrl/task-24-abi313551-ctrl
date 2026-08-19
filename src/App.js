import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Student from "./Components/Student";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/student/:id" element={<Student />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;