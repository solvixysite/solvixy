import { renderToString } from "react-dom/server";
import { MotionConfig } from "framer-motion";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import {
  canonicalUrlForRoute,
  canonicalUrlForPath,
  serializeStructuredData,
  socialMetadataForRoute,
  structuredDataForRoute,
  resolveLocaleRoute,
  localeSwitchRoute,
  routes,
  routeMetadata,
  arabicRouteMetadata,
  supportedLocaleRoutePairs,
  hreflangAlternatesForRoute,
  routeMetadataForLocale,
  fallbackRouteMetadata,
} from "./Pages";
import { isWinterThemeActive } from "./winter";

export const prerenderRoutes = Object.keys(routes);
export const arabicPrerenderRoutes = supportedLocaleRoutePairs.map(
  ({ arabicRoute }) => arabicRoute,
);
export {
  canonicalUrlForRoute,
  canonicalUrlForPath,
  serializeStructuredData,
  socialMetadataForRoute,
  structuredDataForRoute,
  resolveLocaleRoute,
  localeSwitchRoute,
  isWinterThemeActive,
  routeMetadata,
  arabicRouteMetadata,
  supportedLocaleRoutePairs,
  hreflangAlternatesForRoute,
  routeMetadataForLocale,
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
