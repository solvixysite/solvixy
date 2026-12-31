import { useCallback, useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  routes,
  routeMetadataForLocale,
  fallbackRouteMetadata,
  canonicalUrlForPath,
  hreflangAlternatesForRoute,
  socialMetadataForRoute,
  serializeStructuredData,
  structuredDataForRoute,
  resolveLocaleRoute,
  localeSwitchRoute,
  Footer,
  NotFoundPage,
} from "./Pages";
import { isWinterThemeActive } from "./winter";
import { SnowFall } from "./SnowFall";
import { WinterGarland } from "./WinterGarland";
import { BriefContext, type Brief } from "./Interactive";
import { WinterProvider } from "./WinterContext";
import { useReducedMotionPreference } from "./useReducedMotionPreference";
import { LocaleProvider } from "./locale";
function Header({
  route,
  winter,
  locale,
  pathname,
  showLanguageSwitch,
}: {
  route: string;
  winter: boolean;
  locale: "en" | "ar";
  pathname: string;
  showLanguageSwitch: boolean;
}) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const themeInitialized = useRef(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });
  const reduced = useReducedMotionPreference();
  useEffect(() => {
    if (!themeInitialized.current) {
      themeInitialized.current = true;
      const initialTheme =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
      if (initialTheme !== theme) {
        setTheme(initialTheme);
        return;
      }
    }

    document.documentElement.dataset.theme = theme;
    document
      .getElementById("theme-favicon")
      ?.setAttribute(
        "href",
        theme === "dark"
          ? "/solvixy-circular-neon-dark-transparent.ico"
          : "/solvixy-circular-neon-light-transparent.ico",
      );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#181818" : "#f4f6f2");
    try {
      localStorage.setItem("solvixy-theme", theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handler);

    return () => window.removeEventListener("keydown", handler);
  }, [open]);
  const arabic = locale === "ar";
  const prefix = arabic ? "/ar" : "";
  const localizedNav = [
    ["/", arabic ? "الرئيسية" : "Home"],
    ["/services", arabic ? "الخدمات" : "Services"],
    ["/projects", arabic ? "المشاريع" : "Projects"],
    ["/about", arabic ? "من نحن" : "About Us"],
    ["/contact", arabic ? "تواصل معنا" : "Contact"],
  ];
  const switchRoute = localeSwitchRoute(pathname);
  const switchLabel = arabic ? "English" : "العربية";
  const switchAriaLabel = arabic ? "Switch to English" : "التبديل إلى العربية";
  return (
    <header
      className="header"
      dir={arabic ? "rtl" : "ltr"}
      lang={arabic ? "ar-EG" : "en"}
    >
      <div className="nav-inner">
        <Link
          to={arabic ? "/ar/" : "/"}
          className="logo"
          aria-label={arabic ? "الصفحة الرئيسية لسولفكسي" : "Solvixy home"}
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo-light.png"
            alt="SOLVIXY"
            width="164"
            height="41"
            className="logo-day"
          />
          <img
            src="/logo-dark.png"
            alt="SOLVIXY"
            width="164"
            height="41"
            className="logo-night"
          />
        </Link>
        <nav
          aria-label={arabic ? "التنقل الرئيسي" : "Main navigation"}
          id="main-nav"
          className={open ? "open" : ""}
        >
          {localizedNav.map(([href, name]) => {
            const localizedHref =
              href === "/" ? (arabic ? "/ar/" : "/") : `${prefix}${href}`;
            const active =
              route === href || (href !== "/" && route.startsWith(href + "/"));
            return (
              <Link
                key={href}
                className={active ? "current" : ""}
                aria-current={active ? "page" : undefined}
                to={localizedHref}
                onClick={() => setOpen(false)}
              >
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="nav-tools">
          <motion.button
            className="theme-toggle"
            type="button"
            aria-label={
              arabic
                ? `التبديل إلى الوضع ${theme === "dark" ? "الفاتح" : "الداكن"}`
                : `Switch to ${theme === "dark" ? "light" : "dark"} mode`
            }
            aria-pressed={theme === "dark"}
            title={arabic ? "تبديل المظهر" : "Switch theme"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            whileTap={reduced ? undefined : { scale: 0.9 }}
          >
            <svg
              aria-hidden="true"
              className="moon"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              viewBox="0 0 24 24"
            >
              <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z" />
            </svg>
            <svg
              aria-hidden="true"
              className="sun"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
            </svg>
          </motion.button>
          {showLanguageSwitch && (
            <button
              className="language-switch"
              type="button"
              lang={arabic ? "en" : "ar"}
              aria-label={switchAriaLabel}
              title={switchAriaLabel}
              onClick={() => {
                setOpen(false);
                navigate(switchRoute);
              }}
            >
              {switchLabel}
            </button>
          )}
          <Link
            className="nav-cta"
            to={arabic ? "/ar/contact" : "/contact"}
            onClick={() => setOpen(false)}
          >
            {arabic ? "لنبدأ محادثة ↗" : "Let's Talk ↗"}
          </Link>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={
              open
                ? arabic
                  ? "إغلاق قائمة التنقل"
                  : "Close navigation"
                : arabic
                  ? "فتح قائمة التنقل"
                  : "Open navigation"
            }
            onClick={() => setOpen(!open)}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
            >
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M3 6h18M3 12h18M3 18h18"}
              />
            </svg>
          </button>
        </div>
      </div>
      <motion.div
        className="reading-progress"
        aria-hidden="true"
        style={{
          width: "100%",
          scaleX: reduced ? scrollYProgress : progress,
          transformOrigin: "left",
        }}
      />
      {winter && <WinterGarland />}
    </header>
  );
}
export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const resolvedRoute = resolveLocaleRoute(location.pathname);
  const route = resolvedRoute.baseRoute || location.pathname;
  const Page = resolvedRoute.baseRoute
    ? routes[resolvedRoute.baseRoute]
    : NotFoundPage;
  const [brief, setBrief] = useState<Brief | null>(null);
  const [back, setBack] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previousPathname = useRef(location.pathname);
  const pendingMainFocus = useRef(false);
  const attachMain = useCallback((element: HTMLElement | null) => {
    main.current = element;
    if (element && pendingMainFocus.current) {
      element.focus({ preventScroll: true });
      pendingMainFocus.current = false;
    }
  }, []);
  const reduced = useReducedMotionPreference();
  const [winter, setWinter] = useState(() => {
    if (typeof document !== "undefined") {
      const prerendered = document.documentElement.dataset.prerenderWinter;
      if (prerendered === "true" || prerendered === "false") {
        return prerendered === "true";
      }
    }
    return isWinterThemeActive();
  });
  useEffect(() => {
    setWinter(isWinterThemeActive());
  }, []);
  useEffect(() => {
    if (location.pathname === "/ar") {
      navigate("/ar/", { replace: true });
      return;
    }
    document.documentElement.lang = resolvedRoute.locale === "ar" ? "ar" : "en";
    document.documentElement.dir =
      resolvedRoute.locale === "ar" ? "rtl" : "ltr";
  }, [location.pathname, navigate, resolvedRoute.locale]);
  useEffect(() => {
    const scroll = () => setBack(window.scrollY > 650);

    window.addEventListener("scroll", scroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    const metadata =
      routeMetadataForLocale(route, resolvedRoute.locale) ||
      fallbackRouteMetadata;
    document.title = metadata.title;

    function updateMetaTag(
      selector: string,
      attribute: "name" | "property",
      key: string,
      content: string,
    ) {
      const tags = document.head.querySelectorAll<HTMLMetaElement>(selector);
      let tag = tags.item(0);
      tags.forEach((duplicate, index) => {
        if (index > 0) {
          duplicate.remove();
        }
      });
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.append(tag);
      }
      tag.content = content;
    }

    updateMetaTag(
      'meta[name="description"]',
      "name",
      "description",
      metadata.description,
    );
    const socialMetadata = socialMetadataForRoute(route, resolvedRoute.locale);
    if (socialMetadata) {
      for (const { property, content } of socialMetadata.openGraph) {
        updateMetaTag(
          `meta[property="${property}"]`,
          "property",
          property,
          content,
        );
      }
      for (const { name, content } of socialMetadata.twitter) {
        updateMetaTag(`meta[name="${name}"]`, "name", name, content);
      }
    } else {
      document.head
        .querySelectorAll<HTMLMetaElement>(
          'meta[property^="og:"], meta[name^="twitter:"]',
        )
        .forEach((tag) => tag.remove());
    }
    const alternateLocaleTags =
      socialMetadata?.openGraph.some(
        ({ property }) => property === "og:locale:alternate",
      ) ?? false;
    if (!alternateLocaleTags) {
      document.head
        .querySelectorAll<HTMLMetaElement>(
          'meta[property="og:locale:alternate"]',
        )
        .forEach((tag) => tag.remove());
    }
    const structuredData = structuredDataForRoute(route, resolvedRoute.locale);
    const structuredDataScripts =
      document.head.querySelectorAll<HTMLScriptElement>(
        'script#solvixy-structured-data[type="application/ld+json"]',
      );
    if (structuredData) {
      let structuredDataScript = structuredDataScripts.item(0);
      structuredDataScripts.forEach((duplicate, index) => {
        if (index > 0) {
          duplicate.remove();
        }
      });
      if (!structuredDataScript) {
        structuredDataScript = document.createElement("script");
        structuredDataScript.id = "solvixy-structured-data";
        structuredDataScript.type = "application/ld+json";
        document.head.append(structuredDataScript);
      }
      structuredDataScript.textContent =
        serializeStructuredData(structuredData);
    } else {
      structuredDataScripts.forEach((script) => script.remove());
    }
    const canonicalUrl =
      resolvedRoute.baseRoute && resolvedRoute.canonicalRoute
        ? canonicalUrlForPath(resolvedRoute.canonicalRoute)
        : null;
    const canonicalTags = document.head.querySelectorAll<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    let canonicalTag = canonicalTags.item(0);
    if (canonicalUrl) {
      canonicalTags.forEach((duplicate, index) => {
        if (index > 0) {
          duplicate.remove();
        }
      });
      if (!canonicalTag) {
        canonicalTag = document.createElement("link");
        canonicalTag.rel = "canonical";
        document.head.append(canonicalTag);
      }
      canonicalTag.href = canonicalUrl;
    } else {
      canonicalTags.forEach((tag) => tag.remove());
    }
    document.head
      .querySelectorAll<HTMLLinkElement>('link[data-solvixy-hreflang="true"]')
      .forEach((tag) => tag.remove());
    if (
      resolvedRoute.baseRoute &&
      routeMetadataForLocale(route, resolvedRoute.locale)
    ) {
      for (const alternate of hreflangAlternatesForRoute(location.pathname)) {
        const tag = document.createElement("link");
        tag.rel = "alternate";
        tag.hreflang = alternate.hreflang;
        tag.href = alternate.href;
        tag.dataset.solvixyHreflang = "true";
        document.head.append(tag);
      }
    }
    if (previousPathname.current !== location.pathname) {
      previousPathname.current = location.pathname;
      // AnimatePresence can keep the outgoing main mounted during its exit.
      if (
        main.current?.dataset.route === (resolvedRoute.baseRoute || "/404") &&
        main.current
      ) {
        main.current.focus({ preventScroll: true });
      } else {
        pendingMainFocus.current = true;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [
    location.pathname,
    resolvedRoute.baseRoute,
    resolvedRoute.canonicalRoute,
    resolvedRoute.locale,
    route,
  ]);
  return (
    <LocaleProvider locale={resolvedRoute.locale}>
      <BriefContext.Provider value={{ brief, setBrief }}>
        <WinterProvider active={winter}>
          <div className={winter ? "solvixy-winter" : undefined}>
            {winter && <SnowFall variant={route === "/" ? "home" : "inner"} />}
            <a className="skip-link" href="#main">
              {resolvedRoute.locale === "ar"
                ? "انتقل إلى المحتوى"
                : "Skip to content"}
            </a>
            <Header
              route={route}
              winter={winter}
              locale={resolvedRoute.locale}
              pathname={location.pathname}
              showLanguageSwitch={
                resolvedRoute.baseRoute !== null &&
                route !== "/privacy" &&
                route !== "/terms"
              }
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.main
                id="main"
                data-route={resolvedRoute.baseRoute || "/404"}
                ref={attachMain}
                tabIndex={-1}
                key={route}
                className="motion-page"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -5 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              >
                <Page />
              </motion.main>
            </AnimatePresence>
            <Footer locale={resolvedRoute.locale} />
            <motion.button
              className={"back-top" + (back ? " visible" : "")}
              aria-label={
                resolvedRoute.locale === "ar"
                  ? "العودة إلى الأعلى"
                  : "Back to top"
              }
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reduced ? "instant" : "smooth",
                })
              }
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.65"
              >
                <path d="M12 19V5m-6 6 6-6 6 6" />
              </svg>
            </motion.button>
          </div>
        </WinterProvider>
      </BriefContext.Provider>
    </LocaleProvider>
  );
}
