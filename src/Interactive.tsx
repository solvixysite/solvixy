import {
  useEffect,
  useRef,
  useState,
  createContext,
  useContext,
  useId,
} from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  services,
  stages,
  faqs,
  socials,
  arabicServices,
  arabicStages,
  arabicFaqs,
} from "./data";
import { ServiceArtwork } from "./StudioHero";
import { useReducedMotionPreference } from "./useReducedMotionPreference";
import { useLocale } from "./locale";
export type Brief = { service: string; description: string };
export const BriefContext = createContext<{
  brief: Brief | null;
  setBrief: (brief: Brief | null) => void;
}>({ brief: null, setBrief: () => {} });
export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}
export function ServiceIcon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 ? (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18m-12 3-3 3 3 3m6-6 3 3-3 3" />
        </>
      ) : index === 1 ? (
        <>
          <path d="M4 3v17h17M8 16v-5m5 5V6m5 10V9" />
          <circle cx="13" cy="6" r="1" />
        </>
      ) : (
        <>
          <rect x="6" y="6" width="12" height="12" rx="3" />
          <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4m-12-5h4v4h-4z" />
        </>
      )}
    </svg>
  );
}
function Expand({ open, children }: { open: boolean; children: ReactNode }) {
  const reduced = useReducedMotionPreference();
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          className="motion-example-clip"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.27, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
function ServiceCard({
  index,
  localized = false,
}: {
  index: number;
  localized?: boolean;
}) {
  const locale = useLocale();
  const arabic = localized && locale === "ar";
  const s = (arabic ? arabicServices : services)[index];
  const prefix = arabic ? "/ar" : "";
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotionPreference();
  return (
    <motion.article
      className="service-card v3-service"
      id={s.slug}
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduced ? 0 : 0.45,
        delay: reduced ? 0 : index * 0.07,
        ease: "easeOut",
      }}
      whileHover={reduced ? undefined : { y: -4 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div className="card-top">
        <span className="service-icon">
          <ServiceIcon index={index} />
        </span>
        <span className="mono muted">0{index + 1} / 03</span>
      </div>
      <ServiceArtwork index={index} />
      <h3>{s.title}</h3>
      <p className="v3-service-tag">{s.tag}</p>
      <p>{s.description}</p>
      <div className="v3-examples" data-open={open}>
        <button
          type="button"
          className="example-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open
            ? arabic
              ? "إخفاء الأمثلة"
              : "Hide examples"
            : arabic
              ? "استكشف 6 أمثلة"
              : "Explore 6 examples"}
          <motion.span
            className="v3-plus"
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
          >
            +
          </motion.span>
        </button>
        <div id={id}>
          <Expand open={open}>
            <div className="v3-example-content">
              <span className="mono">
                {arabic ? "حالات استخدام عملية" : "PRACTICAL USE CASES"}
              </span>
              <ul>
                {s.examples.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Expand>
        </div>
      </div>
      <Link className="text-link" to={`${prefix}/services/` + s.slug}>
        {arabic ? "استكشف الخدمة" : "Explore service"} <Arrow />
      </Link>
    </motion.article>
  );
}
export function ServiceGrid({
  localized = false,
}: { localized?: boolean } = {}) {
  return (
    <div className="service-grid">
      {services.map((s, index) => (
        <ServiceCard key={s.slug} index={index} localized={localized} />
      ))}
    </div>
  );
}
export function CapabilityExplorer({
  localized = false,
}: { localized?: boolean } = {}) {
  const locale = useLocale();
  const arabic = localized && locale === "ar";
  const prefix = arabic ? "/ar" : "";
  const localizedServices = arabic ? arabicServices : services;
  const [active, setActive] = useState(0);
  const s = localizedServices[active];
  const reduced = useReducedMotionPreference();
  return (
    <motion.div
      className="system-map v3-map"
      aria-label={
        arabic ? "استكشف قدراتنا الثلاث" : "Explore our three capabilities"
      }
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : 0.55 }}
    >
      <div className="map-head">
        <span>SOLVIXY / {arabic ? "القدرات" : "CAPABILITIES"}</span>
        <strong>● {arabic ? "تفاعلي" : "INTERACTIVE"}</strong>
      </div>
      <div className="v3-orbit">
        <svg
          aria-hidden="true"
          className="v3-orbit-lines"
          viewBox="0 0 600 280"
          preserveAspectRatio="none"
        >
          <path
            d="M300 112V65M300 112L104 221M300 112L496 221"
            fill="none"
            stroke="#8c9f77"
            strokeWidth="1.3"
          />
          <motion.path
            d={["M300 112V65", "M300 112L104 221", "M300 112L496 221"][active]}
            key={active}
            stroke="#a3e635"
            strokeWidth="2.3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduced ? 0 : 0.5 }}
          />
          <circle
            cx="300"
            cy="112"
            r="64"
            fill="none"
            stroke="#a3e635"
            strokeOpacity=".35"
          />
          <circle
            cx="300"
            cy="112"
            r="86"
            fill="none"
            stroke="#a3e635"
            strokeOpacity=".12"
          />
        </svg>
        <motion.div
          className="v3-core"
          whileHover={reduced ? undefined : { scale: 1.05 }}
        >
          <img
            alt="SOLVIXY brandmark"
            src="/brandmark.png"
            width="60"
            height="60"
          />
        </motion.div>
        {services.map((x, i) => (
          <motion.button
            key={x.slug}
            type="button"
            className="map-node v3-orbit-node"
            data-node={i}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            whileTap={reduced ? undefined : { scale: 0.97 }}
          >
            <ServiceIcon index={i} />
            <span>
              {arabic
                ? ["تطوير الويب", "البيانات والذكاء", "الذكاء والأتمتة"][i]
                : ["Web Development", "Data & BI", "AI & Automation"][i]}
            </span>
          </motion.button>
        ))}
      </div>
      <div className="map-detail" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: reduced ? 0 : 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -4 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            <span className="mono">
              0{active + 1} / 03 · {arabic ? "قدرة" : "CAPABILITY"}
            </span>
            <h3>{s.title}</h3>
            <p>{s.tag}</p>
          </motion.div>
        </AnimatePresence>
        <Link
          aria-label={(arabic ? "استكشف " : "Explore ") + s.title}
          id="map-link"
          to={`${prefix}/services/` + s.slug}
        >
          <Arrow />
        </Link>
      </div>
      <div className="map-caption">
        <span>{arabic ? "اختر قدرة" : "CHOOSE A CAPABILITY"}</span>
        <span>SOLVIXY</span>
      </div>
    </motion.div>
  );
}
const goals = [
  "Build a web product",
  "Understand business data",
  "Automate business tasks",
];
const phases = ["Idea stage", "Existing product", "Ready to scale"];
const recommendations = [
  "Start by defining your requirements, users and desired business outcome.",
  "Review your current product, identify friction and prioritize improvements.",
  "Map your architecture, growth requirements and integration needs before the next release.",
];
export function Discovery({ localized = false }: { localized?: boolean } = {}) {
  const locale = useLocale();
  const arabic = localized && locale === "ar";
  const prefix = arabic ? "/ar" : "";
  const localizedServices = arabic ? arabicServices : services;
  const localizedGoals = arabic
    ? ["ابنِ منتجًا رقميًا", "افهم بيانات الأعمال", "أتمت مهام الأعمال"]
    : goals;
  const localizedPhases = arabic
    ? ["مرحلة فكرة", "منتج قائم", "جاهز للنمو"]
    : phases;
  const localizedRecommendations = arabic
    ? [
        "ابدأ بتحديد متطلباتك والمستخدمين والنتيجة التجارية المطلوبة.",
        "راجع منتجك الحالي وحدد نقاط الاحتكاك ورتّب التحسينات حسب الأولوية.",
        "ارسم معمارية العمل ومتطلبات النمو والتكاملات قبل الإصدار التالي.",
      ]
    : recommendations;
  const [goal, setGoal] = useState(0),
    [stage, setStage] = useState(0);
  const { setBrief } = useContext(BriefContext);
  const navigate = useNavigate();
  return (
    <div className="discovery-panel">
      <div className="discovery-head">
        <span className="mono">
          {arabic ? "ملخص المشروع / 01" : "PROJECT BRIEF / 01"}
        </span>
        <strong>{arabic ? "تفاعلي" : "Interactive"}</strong>
      </div>
      <div className="discovery-body">
        <h3>
          {arabic
            ? "01. ماذا تريد تحقيقه؟"
            : "01. What do you want to achieve?"}
        </h3>
        <div
          className="goal-grid"
          aria-label={arabic ? "هدف المشروع" : "Project goal"}
        >
          {localizedGoals.map((g, i) => (
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              className="goal"
              key={g}
              aria-pressed={i === goal}
              onClick={() => setGoal(i)}
            >
              {g}
            </motion.button>
          ))}
        </div>
        <h3>{arabic ? "02. أين أنت الآن؟" : "02. Where are you today?"}</h3>
        <div
          className="phase-grid"
          aria-label={arabic ? "مرحلة المشروع" : "Project stage"}
        >
          {localizedPhases.map((p, i) => (
            <motion.button
              whileTap={{ scale: 0.97 }}
              key={p}
              type="button"
              className="phase-choice"
              aria-pressed={i === stage}
              onClick={() => setStage(i)}
            >
              {p}
            </motion.button>
          ))}
        </div>
        <div className="discovery-result" aria-live="polite">
          <span className="mono">
            {arabic ? "نقطة البداية المقترحة" : "SUGGESTED STARTING POINT"}
          </span>
          <motion.div
            key={`${goal}-${stage}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <h3>{localizedServices[goal].title}</h3>
            <p>{localizedRecommendations[stage]}</p>
          </motion.div>
          <button
            className="button primary"
            type="button"
            onClick={() => {
              setBrief({
                service: localizedServices[goal].title,
                description: arabic
                  ? `هدف المشروع: ${localizedGoals[goal]}\nالمرحلة الحالية: ${localizedPhases[stage]}\n\nتفاصيل إضافية: `
                  : `Project goal: ${localizedGoals[goal]}\nCurrent stage: ${localizedPhases[stage]}\n\nAdditional details: `,
              });
              navigate(`${prefix}/contact`);
            }}
          >
            {arabic ? "متابعة بهذا الملخص" : "Continue with this brief"}{" "}
            <Arrow />
          </button>
          <p className="discovery-note">
            {arabic
              ? "هذه خدمة مقترحة وليست عرض سعر. تبقى اختياراتك داخل جلسة المتصفح."
              : "This is a suggested service, not a quote. Your choices stay in this browser session."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactForm({
  localized = false,
}: { localized?: boolean } = {}) {
  const { brief } = useContext(BriefContext);
  const form = useRef<HTMLFormElement>(null);
  const locale = useLocale();
  const arabic = localized && locale === "ar";

  const makeBrief = () => {
    const fd = new FormData(form.current!);
    if (arabic) {
      return [
        ["الاسم الكامل", "name"],
        ["البريد الإلكتروني للعمل", "email"],
        ["اسم الشركة", "company"],
        ["الخدمة المطلوبة", "service"],
        ["ميزانية المشروع", "budget"],
        ["وصف المشروع", "description"],
      ]
        .map(([label, key]) => {
          const raw = String(fd.get(key) || "");
          return `${label}: ${key === "name" ? raw.trim() : raw}`;
        })
        .join("\n");
    }
    return ["name", "email", "company", "service", "budget", "description"]
      .map((k) => {
        const raw = String(fd.get(k) || "");
        return `${k[0].toUpperCase() + k.slice(1)}: ${k === "name" ? raw.trim() : raw}`;
      })
      .join("\n");
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nameInput = form.current?.elements.namedItem("name");
    if (nameInput instanceof HTMLInputElement && !nameInput.value.trim()) {
      nameInput.setCustomValidity(
        arabic ? "يرجى إدخال الاسم الكامل." : "Please enter your full name.",
      );
      nameInput.reportValidity();
      return;
    }

    const message = arabic
      ? `مرحبًا SOLVIXY،

أود مناقشة مشروع.

${makeBrief()}

يرجى إبلاغي بالخطوات التالية.`
      : `Hello SOLVIXY,

I'd like to discuss a project.

${makeBrief()}

Please let me know the next steps.`;

    const whatsappUrl = `https://wa.me/201558408406?text=${encodeURIComponent(message)}`;

    window.location.assign(whatsappUrl);
  }

  return (
    <form
      className="contact-form"
      id="contact-form"
      ref={form}
      onSubmit={submit}
    >
      <div className="form-title">
        <h3>{arabic ? "أخبرنا عن مشروعك" : "Tell us about your project"}</h3>
        <span className="mono">
          / {arabic ? "ملخص المشروع" : "PROJECT BRIEF"}
        </span>
      </div>

      {brief && (
        <div className="prefill-notice">
          {arabic
            ? "تمت إضافة اختيارات استكشاف المشروع إلى الملخص. يمكنك تعديلها قبل المتابعة."
            : "Your project discovery choices have been added to the brief. You can edit them before continuing."}
        </div>
      )}

      <div className="form-row">
        <label>
          {arabic ? "الاسم الكامل *" : "Full name *"}
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            placeholder={arabic ? "اسمك" : "Your name"}
            required
            onInvalid={(event) =>
              event.currentTarget.setCustomValidity(
                arabic
                  ? "يرجى إدخال الاسم الكامل."
                  : "Please enter your full name.",
              )
            }
            onChange={(event) => event.currentTarget.setCustomValidity("")}
          />
        </label>

        <label>
          {arabic ? "البريد الإلكتروني للعمل" : "Business email"}
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          {arabic ? "اسم الشركة" : "Company name"}
          <input
            name="company"
            autoComplete="organization"
            maxLength={150}
            placeholder={
              arabic ? "الشركة أو المؤسسة" : "Company or organization"
            }
          />
        </label>

        <label>
          {arabic ? "الخدمة المطلوبة *" : "Service required *"}
          <select
            name="service"
            defaultValue={brief?.service || ""}
            required
            onInvalid={
              arabic
                ? (event) =>
                    event.currentTarget.setCustomValidity(
                      "يرجى اختيار الخدمة المطلوبة.",
                    )
                : undefined
            }
            onChange={
              arabic
                ? (event) => event.currentTarget.setCustomValidity("")
                : undefined
            }
          >
            <option disabled value="">
              {arabic ? "اختر خدمة" : "Select a service"}
            </option>
            {(arabic ? arabicServices : services).map((s, index) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option>
              {arabic ? "خدمة أخرى / غير متأكد بعد" : "Other / not sure yet"}
            </option>
          </select>
        </label>
      </div>

      <label>
        {arabic ? "ميزانية المشروع (اختياري)" : "Project budget (optional)"}
        <input
          name="budget"
          maxLength={100}
          placeholder={
            arabic
              ? "النطاق والعملة إن كانت معروفة"
              : "Range and currency, if known"
          }
        />
      </label>

      <label>
        {arabic ? "وصف المشروع" : "Project description"}
        <textarea
          name="description"
          defaultValue={brief?.description || ""}
          minLength={10}
          maxLength={5000}
          placeholder={
            arabic
              ? "المشكلة والأهداف وأي تفاصيل أخرى ينبغي معرفتها…"
              : "The problem, goals, and anything we should know…"
          }
          rows={4}
        />
      </label>

      <p className="form-note">
        {arabic
          ? "المتابعة تفتح WhatsApp وتضع بياناتك المدخلة في مسودة رسالة. وتُرسل الرسالة إلى Solvixy عند الضغط على إرسال داخل WhatsApp. "
          : "Continuing opens WhatsApp with your entered details in a draft message. The message is sent to Solvixy when you press Send in WhatsApp. "}
        <Link to="/privacy">
          {arabic ? "معلومات الخصوصية." : "Privacy information."}
        </Link>
      </p>

      <div className="brief-actions">
        <button type="submit" className="button primary">
          {arabic ? "متابعة إلى WhatsApp" : "Continue to WhatsApp"} <Arrow />
        </button>
      </div>
    </form>
  );
}

export function FAQ({
  localized = false,
  items,
}: {
  localized?: boolean;
  items?: ReadonlyArray<readonly [string, string]>;
} = {}) {
  const locale = useLocale();
  const entries = items ?? (localized && locale === "ar" ? arabicFaqs : faqs);
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <div className="faq-list">
      {entries.map(([q, a], i) => (
        <div className="faq-item" key={q}>
          <button
            className="faq-question"
            aria-expanded={i === open}
            aria-controls={`${id}-${i}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {q}
            <motion.span animate={{ rotate: open === i ? 45 : 0 }}>
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </motion.span>
          </button>
          <div id={`${id}-${i}`}>
            <Expand open={i === open}>
              <div className="faq-answer">
                <p>{a}</p>
              </div>
            </Expand>
          </div>
        </div>
      ))}
    </div>
  );
}
export function Process({ localized = false }: { localized?: boolean } = {}) {
  const locale = useLocale();
  const arabic = localized && locale === "ar";
  const entries = arabic ? arabicStages : stages;
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length)
          setActive(Number((visible[0].target as HTMLElement).dataset.stage));
      },
      { rootMargin: "-15% 0px -35% 0px", threshold: [0, 0.3, 0.7] },
    );
    ref.current
      ?.querySelectorAll(".stage")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="process-layout">
      <div className="process-intro">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="index">04</span>
            <span className="mini-line" />
            {arabic ? "كيف نعمل" : "HOW WE WORK"}
          </div>
          <h2>
            {arabic
              ? "من السؤال الأول إلى الإصدار النهائي."
              : "From the first question to the final release."}
          </h2>
          <p>
            {arabic
              ? "عملية تعاون واضحة من ست مراحل تجعل النتيجة التجارية محور التطوير."
              : "A clear, collaborative six-stage process that keeps the business outcome at the center of development."}
          </p>
        </div>
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            animate={{ width: `${((active + 1) / stages.length) * 100}%` }}
          />
        </div>
        <div className="mono progress-label">
          0{active + 1} — {entries[active][0].toUpperCase()}
        </div>
      </div>
      <div className="timeline" ref={ref}>
        {entries.map(([title, desc], i) => (
          <motion.article
            key={title}
            data-stage={i}
            className={"stage" + (active === i ? " active" : "")}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
          >
            <span className="stage-number">0{i + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
            <Arrow />
          </motion.article>
        ))}
      </div>
    </div>
  );
}
export const socialLinks = socials;
