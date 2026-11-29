import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { matchRoute } from "./routes";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App route={matchRoute(window.location.pathname)} />
  </StrictMode>
);

// Production pages arrive prerendered, so hydrate. `vite dev` serves an empty
// shell, so render from scratch there.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
