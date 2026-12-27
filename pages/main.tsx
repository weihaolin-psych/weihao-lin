import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HomePage } from "../src/components/home-page";
import "../src/styles.css";

const assetBase = import.meta.env.BASE_URL;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HomePage assetBase={assetBase} />
  </StrictMode>,
);
