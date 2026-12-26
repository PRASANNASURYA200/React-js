import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Student from "./App.jsx";
import Students from "./Class.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
  <Student />
  <Students />
  </StrictMode>
  
);
 