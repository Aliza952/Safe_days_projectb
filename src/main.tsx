import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";          // <— use ./App (not ./components/App.tsx)
import "./index.css";
import "leaflet/dist/leaflet.css";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
