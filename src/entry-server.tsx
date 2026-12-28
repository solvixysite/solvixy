import { renderToString } from "react-dom/server";
import { MotionConfig } from "framer-motion";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import {
  canonicalUrlForRoute,
  socialMetadataForRoute,
  routes,
  routeMetadata,
  fallbackRouteMetadata,
} from "./Pages";
import { isWinterThemeActive } from "./winter";

export const prerenderRoutes = Object.keys(routes);
export {
  canonicalUrlForRoute,
  socialMetadataForRoute,
  isWinterThemeActive,
  routeMetadata,
  fallbackRouteMetadata,
};

export function renderRoute(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </StaticRouter>,
  );
}
