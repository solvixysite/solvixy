import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { resolveLocaleRoute } from "./Pages";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </BrowserRouter>
);

const { baseRoute, locale } = resolveLocaleRoute(window.location.pathname);
const prerenderedRoute = root.querySelector("main")?.dataset.route;
const matchesPrerenderedPage =
  prerenderedRoute === (baseRoute ?? "/404") &&
  document.documentElement.dir === (locale === "ar" ? "rtl" : "ltr");

// A shared 404 or preview fallback can be served for a different route or locale.
if (import.meta.env.DEV || !matchesPrerenderedPage) {
  createRoot(root).render(app);
} else {
  hydrateRoot(root, app);
}
