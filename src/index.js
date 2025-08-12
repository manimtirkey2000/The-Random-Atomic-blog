import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";
// import App from "./App-memo"; // Import the memoized version of App
import App from "./App"; // Import the regular version of App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
