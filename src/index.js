import React from "react";
import ReactDOM from "react-dom/client"; // This is the new import for React 18
import { BrowserRouter } from "react-router-dom";
import App from "./components/App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
