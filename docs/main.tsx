import "../src/styles/index.scss";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { DocsApp } from "./App";

document.body.style.margin = "0";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DocsApp />
  </StrictMode>,
);
