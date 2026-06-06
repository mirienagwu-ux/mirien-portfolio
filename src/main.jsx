// main.jsx — application entry point.
// This file boots React, wraps the app in the Router, and renders it to #root.
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter gives us clean URLs (e.g. /about) for each page */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
