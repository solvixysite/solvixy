import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "./data";
import { Link } from "react-router-dom";
import { ChristmasDecorations } from "./ChristmasDecorations";
import { useWinterTheme } from "./WinterContext";
import { useReducedMotionPreference } from "./useReducedMotionPreference";
import { useLocale } from "./locale";

const MotionLink = motion.create(Link);

const demos = [
  {
    tab: "Web",
    title: "Web experience",
    subtitle: "Responsive interface",
    label: "WEB / PRODUCT",
    slug: "web-development",
    art: '<div class="v5-web-visual"><div class="v5-browser"><div class="v5-browser-top"><i></i><i></i><i></i><span>example website</span></div><div class="v5-browser-body"><div class="v5-mini-copy"><b>Designed<br/>to make<br/>an impact.</b><small>Modern digital experiences</small><span class="v5-mini-cta">Explore ↗</span></div><div class="v5-mini-art"><svg viewBox="0 0 100 120" aria-hidden="true"><path d="M77 10H31L10 31v24h48v13H32v18H10v24h47l23-23V63H32V49h25V31h20z" fill="#a3e635"/><path d="M84 10h8v8h-8zM4 110h7v7H4z" fill="#f4f6f2"/></svg></div></div></div><div class="v5-phone"><small>WEB / MOBILE</small><div class="v5-phone-art">✳</div><b>Built for<br/>every screen.</b><span class="v5-mini-cta">Discover</span></div></div>',
  },
  {
    tab: "Data & BI",
    title: "Business dashboard",
    subtitle: "Example data only",
    label: "DATA / INSIGHTS",
    slug: "data-analytics",
    art: '<div class="v5-chart"><div class="v5-kpis"><div><small>Revenue</small><b>42.8k</b></div><div><small>Orders</small><b>1,284</b></div><div><small>Growth</small><b>+18%</b></div></div><div class="v5-bars"><i style="--h:28%;--d:0.000s"></i><i style="--h:43%;--d:0.065s"></i><i style="--h:34%;--d:0.130s"></i><i style="--h:58%;--d:0.195s"></i><i style="--h:49%;--d:0.260s"></i><i style="--h:76%;--d:0.325s"></i><i style="--h:66%;--d:0.390s"></i><i style="--h:96%;--d:0.455s"></i></div><div class="v5-axis"><span>JAN</span><span>MAR</span><span>MAY</span><span>AUG</span></div></div>',
  },
  {
    tab: "AI & Automation",
    title: "Intelligent workflow",
    subtitle: "Illustrative workflow",
    label: "AI / AUTOMATION",
    slug: "ai-automation",
    art: '<div class="v5-flow"><div class="v5-flow-node"><i>↳</i> Incoming document <small>INPUT</small></div><div class="v5-flow-line"></div><div class="v5-flow-node"><i>✳</i> Extract &amp; classify <small>AI</small></div><div class="v5-flow-line"></div><div class="v5-flow-node"><i>✓</i> Review-ready record <small>OUTPUT</small></div></div>',
  },
];

const arabicDemos = [
  {
    tab: "الويب",
    title: "تجربة ويب",
    subtitle: "واجهة متجاوبة",
    label: "ويب / منتج",
    slug: "web-development",
    art: '<div class="v5-web-visual"><div class="v5-browser"><div class="v5-browser-top"><i></i><i></i><i></i><span>مثال لموقع ويب</span></div><div class="v5-browser-body"><div class="v5-mini-copy"><b>مصممة<br/>لتحدث<br/>أثرًا.</b><small>تجارب رقمية حديثة</small><span class="v5-mini-cta">استكشف ↗</span></div><div class="v5-mini-art"><svg viewBox="0 0 100 120" aria-hidden="true"><path d="M77 10H31L10 31v24h48v13H32v18H10v24h47l23-23V63H32V49h25V31h20z" fill="#a3e635"/><path d="M84 10h8v8h-8zM4 110h7v7H4z" fill="#f4f6f2"/></svg></div></div></div><div class="v5-phone"><small>ويب / هاتف</small><div class="v5-phone-art">✳</div><b>مصممة لكل<br/>الشاشات.</b><span class="v5-mini-cta">اكتشف</span></div></div>',
  },
  {
    tab: "البيانات والذكاء",
    title: "لوحة أعمال",
    subtitle: "بيانات مثال فقط",
    label: "بيانات / رؤى",
    slug: "data-analytics",
    art: '<div class="v5-chart"><div class="v5-kpis"><div><small>الإيرادات</small><b>42.8k</b></div><div><small>الطلبات</small><b>1,284</b></div><div><small>النمو</small><b>+18%</b></div></div><div class="v5-bars"><i style="--h:28%;--d:0.000s"></i><i style="--h:43%;--d:0.065s"></i><i style="--h:34%;--d:0.130s"></i><i style="--h:58%;--d:0.195s"></i><i style="--h:49%;--d:0.260s"></i><i style="--h:76%;--d:0.325s"></i><i style="--h:66%;--d:0.390s"></i><i style="--h:96%;--d:0.455s"></i></div><div class="v5-axis"><span>يناير</span><span>مارس</span><span>مايو</span><span>أغسطس</span></div></div>',
  },
  {
    tab: "الذكاء والأتمتة",
    title: "سير عمل ذكي",
    subtitle: "سير عمل توضيحي",
    label: "ذكاء / أتمتة",
    slug: "ai-automation",
    art: '<div class="v5-flow"><div class="v5-flow-node"><i>↳</i> مستند وارد <small>إدخال</small></div><div class="v5-flow-line"></div><div class="v5-flow-node"><i>✳</i> استخراج وتصنيف <small>ذكاء</small></div><div class="v5-flow-line"></div><div class="v5-flow-node"><i>✓</i> سجل جاهز للمراجعة <small>مخرجات</small></div></div>',
  },
];

const visuals = [
  '<svg viewBox="0 0 240 128" aria-hidden="true"><rect x="38" y="19" width="132" height="86" rx="7" fill="#2e382b" stroke="#a3e635"/><path d="M38 34h132" stroke="#a3e635"/><circle cx="47" cy="27" r="2" fill="#a3e635"/><circle cx="54" cy="27" r="2" fill="#a3e635"/><path d="m72 56-15 12 15 12m37-24 15 12-15 12m-14-28-11 32" fill="none" stroke="#a3e635" stroke-width="3" stroke-linecap="round"/><rect x="151" y="49" width="44" height="67" rx="7" fill="#181818" stroke="#a3e635"/><path d="M162 62h22m-22 9h22m-22 9h14" stroke="#a3e635" stroke-opacity=".65"/></svg>',
  '<svg viewBox="0 0 240 128" aria-hidden="true"><path d="M39 16v95h165" fill="none" stroke="#889582"/><g fill="#a3e635"><rect x="53" y="79" width="18" height="31" rx="3"/><rect x="80" y="64" width="18" height="46" rx="3"/><rect x="107" y="72" width="18" height="38" rx="3"/><rect x="134" y="42" width="18" height="68" rx="3"/><rect x="161" y="23" width="18" height="87" rx="3"/></g><path d="M62 67 89 52 116 60 143 30 170 11" fill="none" stroke="#f4f6f2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/></svg>',
  '<svg viewBox="0 0 240 128" aria-hidden="true"><g fill="#283326" stroke="#a3e635"><rect x="24" y="43" width="47" height="42" rx="9"/><rect x="96" y="39" width="51" height="50" rx="12"/><rect x="172" y="43" width="47" height="42" rx="9"/></g><path d="M71 64h25m51 0h25" stroke="#a3e635" stroke-width="2" stroke-dasharray="4 3"/><path d="M36 57h23m-23 7h16m-16 7h19M120 48v32m-16-16h32m-27-11 22 22m0-22-22 22m77 10 6 6 13-16" stroke="#a3e635" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
];

export function ServiceArtwork({ index }: { index: number }) {
  return (
    <div
      className="v5-service-visual"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: visuals[index] }}
    />
  );
}

export function StudioHero() {
  const locale = useLocale();
  const arabic = locale === "ar";
  const prefix = arabic ? "/ar" : "";
  const activeDemos = arabic ? arabicDemos : demos;
  const [active, setActive] = useState(0);
  const reduce = useReducedMotionPreference();
  const winter = useWinterTheme();
  const d = activeDemos[active];
  const spring = { type: "spring" as const, stiffness: 125, damping: 24 };
  const show = { opacity: 1, y: 0 };
  const start = { opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 };

  return (
    <section className="v5-hero" id="home">
      {winter && <ChristmasDecorations />}
      <div className="wrap">
        <div className="v5-hero-inner">
          <motion.div
            className="v5-copy"
            initial={start}
            animate={show}
            transition={{ ...spring }}
          >
            {/* <div className="v5-overline">
              <i />
              {arabic ? "استوديو تقني مستقل" : "Independent technology studio"}
              {winter && (
                <a href="#season-offers" className="winter-hero-chip">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z" />
                  </svg>
                  {arabic ? "عروض الموسم · اسألنا" : "Holiday offers · Ask us"}
                </a>
              )}
            </div> */}

            <motion.h1
              className="v5-headline"
              initial={start}
              animate={show}
              transition={{ ...spring, delay: reduce ? 0 : 0.08 }}
            >
              {arabic ? "ابنِ بذكاء." : "Build smarter."}
              <motion.span
                initial={start}
                animate={show}
                transition={{ ...spring, delay: reduce ? 0 : 0.18 }}
              >
                {arabic ? "وتقدّم أبعد." : "Move further."}
              </motion.span>
            </motion.h1>

            <motion.p
              className="v5-lead"
              initial={start}
              animate={show}
              transition={{ ...spring, delay: reduce ? 0 : 0.24 }}
            >
              {arabic
                ? "تجارب ويب جذابة. بيانات تدعم القرار. وأدوات ذكاء اصطناعي وأتمتة تبسّط العمل. نصمم حلولًا رقمية حول احتياجات عملك."
                : "Web experiences that engage. Data that informs. AI that makes work simpler. We engineer digital solutions around your business."}
            </motion.p>

            <div className="v5-actions">
              <MotionLink
                whileTap={reduce ? undefined : { scale: 0.96 }}
                className="button primary"
                to={`${prefix}/contact`}
              >
                {arabic ? "ابدأ مشروعًا ↗" : "Start a project ↗"}
              </MotionLink>

              <motion.a
                whileTap={reduce ? undefined : { scale: 0.96 }}
                className="button secondary"
                href="#services"
              >
                {arabic ? "استكشف الخدمات ↓" : "Explore services ↓"}
              </motion.a>
            </div>

            <div className="v5-note">
              {arabic
                ? "من التحديات المعقدة إلى الحلول الرقمية الذكية."
                : "From complex challenges to intelligent digital solutions."}
            </div>
          </motion.div>

          <motion.div
            className="v5-studio"
            initial={{
              opacity: reduce ? 1 : 0,
              y: reduce ? 0 : 28,
              scale: reduce ? 1 : 0.97,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...spring, delay: reduce ? 0 : 0.15 }}
          >
            <div className="v5-studio-top">
              <div className="v5-studio-brand">
                <img src="/brandmark.png" alt="" /> SOLVIXY / STUDIO
              </div>
              <span>{arabic ? "عرض تفاعلي" : "INTERACTIVE DEMO"}</span>
            </div>

            <div
              className="v5-tabs"
              aria-label={arabic ? "استكشف القدرات" : "Explore capabilities"}
            >
              {activeDemos.map((item, i) => (
                <motion.button
                  key={item.slug}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  className="v5-tab"
                  aria-pressed={active === i}
                  type="button"
                  onClick={() => setActive(i)}
                >
                  {item.tab}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={d.slug}
                className="v5-demo"
                initial={{ opacity: 0, x: reduce ? 0 : 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -12 }}
                transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
              >
                <div className="v5-demo-top">
                  <div>
                    <p className="v5-demo-title">{d.title}</p>
                    <p>{d.subtitle}</p>
                  </div>
                  <span className="v5-demo-badge">
                    {arabic ? "نموذج" : "CONCEPT"}
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={reduce ? { duration: 0 } : spring}
                  dangerouslySetInnerHTML={{ __html: d.art }}
                />

                <div className="v5-demo-bottom">
                  <span>{d.label}</span>
                  <span>{arabic ? "للتوضيح فقط" : "ILLUSTRATIVE ONLY"}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="v5-studio-bottom">
              <span>
                {arabic
                  ? "اختر مجالًا للاستكشاف"
                  : "Choose a capability to explore"}
              </span>
              <Link to={`${prefix}/services/` + activeDemos[active].slug}>
                {arabic ? "استكشف الخدمة ↗" : "Explore service ↗"}
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="v5-hero-footer">
          <span>
            {arabic
              ? "تصميم. هندسة. ذكاء."
              : "DESIGN. ENGINEERING. INTELLIGENCE."}
          </span>
          <a href="#services">
            <i className="v5-scroll-dot" />{" "}
            {arabic ? "مرّر للاستكشاف" : "SCROLL TO EXPLORE"}
          </a>
          <span>{arabic ? "01 — 03 / القدرات" : "01 — 03 / CAPABILITIES"}</span>
        </div>
      </div>
    </section>
  );
}
