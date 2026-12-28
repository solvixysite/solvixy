import { motion } from "framer-motion";
import { StudioHero } from "./StudioHero";
import { SeasonOffers } from "./SeasonOffers";
import { SnowDrift } from "./SnowDrift";
import { WinterGarland } from "./WinterGarland";
import { CandyCaneIcon, GingerbreadIcon, MiniTreeIcon, StockingIcon } from "./WinterIcons";
import { useWinterTheme } from "./WinterContext";
import { services } from "./data";

import {
  Discovery,
  ContactForm,
  FAQ,
  Process,
  ServiceGrid,
} from "./Interactive";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export function Footer() {
  const winter = useWinterTheme();
  return (
    <footer className={"footer"}>
      {winter && <SnowDrift variant={2} className="winter-footer-drift" />}
      {winter && <WinterGarland className="winter-footer-garland" />}
      <div className={"wrap"}>
        <div className={"footer-grid"}>
          <div>
            <Link to={"/"}>
              <img
                alt={"SOLVIXY"}
                height={"46"}
                src={"/logo-dark.png"}
                width={"190"}
              />
            </Link>
            <p>
              {
                "From complex challenges to intelligent digital solutions. That's Solvixy."
              }
            </p>
          </div>
          <div>
            <h3>{"Explore"}</h3>
            <Link to={"/"}>{"Home"}</Link>
            <Link to={"/services"}>{"Services"}</Link>
            <Link to={"/projects"}>{"Projects"}</Link>
            <Link to={"/about"}>{"About Us"}</Link>
            <Link to={"/contact"}>{"Contact"}</Link>
          </div>
          <div>
            <h3>{"Capabilities"}</h3>
            <Link to={"/services/web-development"}>{"Web Development"}</Link>
            <Link to={"/services/data-analytics"}>
              {"Data Analytics & Business Intelligence"}
            </Link>
            <Link to={"/services/ai-automation"}>
              {"AI & Intelligent Automation"}
            </Link>
          </div>
          <div>
            <h3>{"Connect"}</h3>
            <div className={"v3-socials"} aria-label={"SOLVIXY social media"}>
              <a
                href={"https://www.facebook.com/share/1F2hRYV6Mt/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Facebook"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M14 8h3V4h-3c-4 0-6 2-6 6v2H5v4h3v8h4v-8h4l1-4h-5v-2c0-1.4.6-2 2-2z"
                    }
                  ></path>
                </svg>
                <span>{"Facebook"}</span>
              </a>
              <a
                href={
                  "https://www.tiktok.com/@solvixy.site?_r=1&_t=ZS-9CGRjnMx1aZ"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on TikTok"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M15 2h4c.3 3 2 4.7 5 5v4a11 11 0 0 1-5-1.8V17a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3z"
                    }
                  ></path>
                </svg>
                <span>{"TikTok"}</span>
              </a>
              <a
                href={
                  "https://www.instagram.com/solvixy.site?utm_source=qr&dmpr=Z3FwaGljaThlMWRt"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Instagram"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"5"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></rect>
                  <circle
                    cx={"12"}
                    cy={"12"}
                    r={"4"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></circle>
                  <circle
                    cx={"17.5"}
                    cy={"6.8"}
                    r={"1.2"}
                    fill={"currentColor"}
                  ></circle>
                </svg>
                <span>{"Instagram"}</span>
              </a>
              <a
                href={"https://www.linkedin.com/company/solvixy/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on LinkedIn"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M3 8h4v13H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 2m5 6h4v2c1-1.4 2.3-2.2 4-2.2 3.7 0 4 2.8 4 6V21h-4v-6c0-1.5-.1-3.3-2-3.3s-2 1.8-2 3.3v6h-4z"
                    }
                  ></path>
                </svg>
                <span>{"LinkedIn"}</span>
              </a>
            </div>
            <Link to={"/contact"}>
              {"Start a project "}
              <svg
                aria-hidden={"true"}
                fill={"none"}
                height={"14"}
                stroke={"currentColor"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                strokeWidth={"1.6"}
                viewBox={"0 0 24 24"}
                width={"14"}
              >
                <path d={"M6 18 18 6"}></path>
                <path d={"M7 6h11v11"}></path>
              </svg>
            </Link>
          </div>
        </div>
        <div className={"footer-bottom"}>
          <span>{"© 2026 SOLVIXY"}</span>
          {winter && (
            <span className="winter-footer-greeting">
              <span className="winter-footer-motifs" aria-hidden="true">
                <MiniTreeIcon />
                <GingerbreadIcon />
                <CandyCaneIcon />
                <StockingIcon />
              </span>
              {"Happy holidays from SOLVIXY. Wishing you a bright 2027."}
            </span>
          )}
          <div>
            <Link to={"/privacy"}>{"Privacy Policy"}</Link>
            <Link to={"/terms"}>{"Terms of Service"}</Link>
          </div>
          <a href={"#home"}>{"Back to top ↑"}</a>
        </div>
      </div>
    </footer>
  );
}

function Section1() {
  return <StudioHero />;
}

export function NotFoundPage() {
  return (
    <section className={"wrap page-intro"}>
      <div className={"eyebrow"}>404</div>
      <h1>
        {"Page not found"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>{"The page you are looking for does not exist."}</p>
      <Link className={"button primary"} to={"/"}>
        {"Return home"}
      </Link>
    </section>
  );
}

function Section2() {
  return (
    <div className={"capability-band"}>
      <div className={"wrap band-inner"}>
        <Link className={"band-cell"} to={"/services/web-development"}>
          <i></i>
          {"Web Development"}
        </Link>
        <Link className={"band-cell"} to={"/services/data-analytics"}>
          <i></i>
          {"Data Analytics & Business Intelligence"}
        </Link>
        <Link className={"band-cell"} to={"/services/ai-automation"}>
          <i></i>
          {"AI & Intelligent Automation"}
        </Link>
      </div>
    </div>
  );
}

function Section3() {
  return (
    <section className={"section overview"} id={"about"}>
      <div className={"wrap overview-grid"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"01"}</span>
            <span className={"mini-line"}></span>
            {"WHO WE ARE"}
          </div>
          <h2>{"Engineering across disciplines."}</h2>
        </div>
        <div className={"overview-right"}>
          <h3>{"Technology built around your business."}</h3>
          <p>
            {
              "SOLVIXY brings together software engineering, digital product development and intelligent systems to turn business challenges into practical technology. We look at the whole problem — not just the code."
            }
          </p>
        </div>
      </div>
    </section>
  );
}

function Section4() {
  return (
    <section className={"section wrap"} id={"services"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>
          <span className={"index"}>{"02"}</span>
          <span className={"mini-line"}></span>
          {"WHAT WE DO"}
        </div>
        <h2>{"Engineering across the digital spectrum."}</h2>
        <p>
          {
            "Three focused disciplines. Practical solutions for real business needs."
          }
        </p>
      </div>
      <ServiceGrid />
    </section>
  );
}

function Section5() {
  return (
    <section className={"section discovery"} id={"discovery"}>
      <div className={"wrap discovery-layout"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"03"}</span>
            <span className={"mini-line"}></span>
            {"PROJECT DISCOVERY"}
          </div>
          <h2>
            {"Start with your business challenge"}
            <span className={"lime-dot"}>{"."}</span>
          </h2>
          <p>
            {
              "Not sure which service fits? Tell us what you want to achieve and where you are today. Explore a practical starting point for your project."
            }
          </p>
          <div className={"brand-stripe"}>
            <b></b>
            {" BUILT AROUND YOUR GOALS"}
          </div>
        </div>
        <Discovery />
      </div>
    </section>
  );
}

function ConceptDashboardCard({
  path,
  title,
  image,
  imageAlt,
  description,
}: {
  path: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
}) {
  return (
    <Link className={"project-card"} to={path} aria-label={"View " + title + " case study"}>
      <div className={"project-cover"}>
        <img src={image} alt={imageAlt} loading={"lazy"} />
      </div>
      <div className={"project-copy"}>
        <div className={"project-title"}>
          <h3>{title}</h3>
          <span className={"project-badge"}>{"CONCEPT PROJECT"}</span>
        </div>
        <span className={"mono muted"}>{"DATA ANALYTICS & BI"}</span>
        <p>{description}</p>
        <span className={"text-link"}>{"View case study ↗"}</span>
      </div>
    </Link>
  );
}

function ProjectCards({ showConceptIntro = false }: { showConceptIntro?: boolean }) {
  return (
    <div className={"project-grid"}>
      <Link
        className={"project-card"}
        to={"/projects/fluenzy-academy"}
        aria-label={"View Fluenzy Academy case study"}
      >
        <div className={"project-cover"}>
          <img
            src={"/projects/fluenzy-academy/hero-laptop.jpeg"}
            alt={"Fluenzy Academy website preview"}
            loading={"lazy"}
          />
        </div>
        <div className={"project-copy"}>
          <div className={"project-title"}>
            <h3>{"Fluenzy Academy"}</h3>
            <span className={"project-badge"}>{"CLIENT PROJECT"}</span>
          </div>
          <span className={"mono muted"}>
            {"WEB DEVELOPMENT / LANDING PAGE"}
          </span>
          <p>
            {
              "A professional digital presence for an English language academy in Alexandria, showcasing courses, student offers and enquiry options."
            }
          </p>
          <span className={"text-link"}>{"View case study ↗"}</span>
        </div>
      </Link>

      <Link
        className={"project-card"}
        to={"/projects/hallaniyat-island"}
        aria-label={"View Hallaniyat Island case study"}
      >
        <div className={"project-cover"}>
          <img
            src={"/projects/hallaniyat-island/Hero.jpg"}
            alt={"Hallaniyat Island website preview"}
            loading={"lazy"}
          />
        </div>
        <div className={"project-copy"}>
          <div className={"project-title"}>
            <h3>{"Hallaniyat Island"}</h3>
            <span className={"project-badge"}>{"CLIENT PROJECT"}</span>
          </div>
          <span className={"mono muted"}>
            {"WEB APPLICATION / ADMIN DASHBOARD"}
          </span>
          <p>
            {
              "A website and registration management platform for a diving company in Oman, combining activity discovery with operational workflows."
            }
          </p>
          <span className={"text-link"}>{"View case study ↗"}</span>
        </div>
      </Link>

      {showConceptIntro && (
        <div className={"split-heading project-group-heading"}>
          <div className={"section-heading"}>
            <div className={"eyebrow"}>
              <span className={"index"}>{"04"}</span>
              <span className={"mini-line"}></span>
              {"02 / CONCEPT PROJECTS"}
            </div>
            <h2 className={"project-group-title"}>
              {"Concept projects. Creative possibilities."}
            </h2>
            <p>
              {
                "Explore self-initiated projects crafted by the Solvixy team to showcase our capabilities, explore ideas, and demonstrate what's possible through thoughtful digital solutions."
              }
            </p>
          </div>
          <span className={"mono dark-muted"}>{"SOLVIXY CONCEPT WORK"}</span>
        </div>
      )}

      <Link
        className={"project-card"}
        to={"/projects/wedding-invitation"}
        aria-label={"View Wedding Invitation concept project"}
      >
        <div className={"project-cover"}>
          <img
            src={"/projects/Wedding-Invitation/home_lap.jpeg"}
            alt={"Sarah and James wedding invitation website home page"}
            loading={"lazy"}
          />
        </div>
        <div className={"project-copy"}>
          <div className={"project-title"}>
            <h3>{"Wedding Invitation Website"}</h3>
            <span className={"project-badge"}>{"CONCEPT PROJECT"}</span>
          </div>
          <span className={"mono muted"}>
            {"WEDDING WEBSITE / DIGITAL INVITATION"}
          </span>
          <p>
            {
              "A single-page invitation concept bringing the couple’s story, event details, schedule, gallery and RSVP prompt together."
            }
          </p>
          <span className={"text-link"}>{"View case study ↗"}</span>
        </div>
      </Link>

      <ConceptDashboardCard
        path={"/projects/employees-dashboard"}
        title={"Employees Dashboard"}
        image={"/projects/Employees-dashboard/dashboard.png"}
        imageAlt={"Employees Report workforce analytics dashboard"}
        description={
          "A workforce analytics concept presenting employee, department, center and hiring-trend views."
        }
      />
      <ConceptDashboardCard
        path={"/projects/financial-dashboard"}
        title={"Financial Dashboard"}
        image={"/projects/Fainancial-dashboard/finance_dashboard.png"}
        imageAlt={"Financials Dashboard executive financial analytics dashboard"}
        description={
          "An executive financial analytics concept for comparing sales, profit, discounts, products and customer segments."
        }
      />
    </div>
  );
}

function Section6() {
  return (
    <section className={"section dark"} id={"projects"}>
      <div className={"wrap"}>
        <div className={"split-heading"}>
          <div className={"section-heading"}>
            <div className={"eyebrow"}>
              <span className={"index"}>{"04"}</span>
              <span className={"mini-line"}></span>
              {"SELECTED WORK"}
            </div>
            <h2>{"Built to solve real problems."}</h2>
            <p>
              {
                "A closer look at how business challenges become engineered solutions."
              }
            </p>
          </div>
          <span className={"mono dark-muted"}>
            {"PROBLEM → SOLUTION → IMPACT"}
          </span>
        </div>
        <ProjectCards />
      </div>
    </section>
  );
}

function Section7() {
  return (
    <section className={"section wrap"} id={"process"}>
      <Process />
    </section>
  );
}

function Section8() {
  return (
    <section className={"section wrap"} id={"technology"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>
          <span className={"index"}>{"07"}</span>
          <span className={"mini-line"}></span>
          {"OUR TOOLKIT"}
        </div>
        <h2>{"The right tools for the right challenge."}</h2>
        <p>
          {
            "Engineering choices follow the product requirements. The confirmed company technology inventory is awaiting approval."
          }
        </p>
      </div>
      <div className={"tech-grid"}>
        <article>
          <span className={"mono muted"}>{"01"}</span>
          <h3>{"Frontend"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"02"}</span>
          <h3>{"Backend"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"03"}</span>
          <h3>{"Mobile"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"04"}</span>
          <h3>{"AI & Data Science"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"05"}</span>
          <h3>{"Cybersecurity"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"06"}</span>
          <h3>{"Databases"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"07"}</span>
          <h3>{"Cloud & DevOps"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"08"}</span>
          <h3>{"Design & Collaboration"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
      </div>
    </section>
  );
}

function Section9() {
  return (
    <section className={"section dark"} id={"why"}>
      <div className={"wrap why-grid brand-callout"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"08"}</span>
            <span className={"mini-line"}></span>
            {"THE SOLVIXY APPROACH"}
          </div>
          <h2>{"Technology is the means. Your business is the point."}</h2>
        </div>
        <div className={"why-items"}>
          <article>
            <span className={"mono"}>{"01"}</span>
            <div>
              <h3>{"Multidisciplinary expertise"}</h3>
              <p>
                {
                  "Bring complementary technical perspectives to a single business challenge."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"02"}</span>
            <div>
              <h3>{"Business-driven development"}</h3>
              <p>
                {
                  "Start with what the solution needs to achieve, not a predetermined technology."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"03"}</span>
            <div>
              <h3>{"Scalable engineering"}</h3>
              <p>
                {
                  "Consider maintainability and future needs as part of the architecture."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"04"}</span>
            <div>
              <h3>{"End-to-end collaboration"}</h3>
              <p>
                {
                  "Keep requirements, design, development and delivery connected."
                }
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Section10() {
  return (
    <section className={"section wrap"} id={"testimonials"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>
          <span className={"index"}>{"09"}</span>
          <span className={"mini-line"}></span>
          {"CLIENT PERSPECTIVES"}
        </div>
        <h2>{"The experience behind the outcome."}</h2>
      </div>
      <div className={"testimonial-empty"}>
        <span className={"quote-mark"}>{"“"}</span>
        <div>
          <h3>{"Client feedback pending publication."}</h3>
          <p>
            {"Only genuine, approved customer testimonials will appear here."}
          </p>
        </div>
        <span className={"mono muted"}>{"AWAITING CONTENT"}</span>
      </div>
    </section>
  );
}

function Section11() {
  return (
    <section className={"section neutral"} id={"faq"}>
      <div className={"wrap faq-layout"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"10"}</span>
            <span className={"mini-line"}></span>
            {"GOOD TO KNOW"}
          </div>
          <h2>{"Questions before we begin."}</h2>
          <p>{"A few things worth discussing before starting a project."}</p>
        </div>
        <FAQ />
      </div>
    </section>
  );
}

function Section12() {
  return (
    <section className={"section contact brand-callout"} id={"contact"}>
      <div className={"wrap contact-grid"}>
        <div>
          <div className={"eyebrow"}>
            <span className={"index"}>{"11"}</span>
            <span className={"mini-line"}></span>
            {"START A CONVERSATION"}
          </div>
          <h2>
            {"Have a challenge?"}
            <br />
            {"Let's engineer"}
            <br />
            {"the solution"}
            <span className={"lime-dot"}>{"."}</span>
          </h2>
          <p>
            {
              "Tell us what you're working on and what you want to achieve. The right solution begins with the right conversation."
            }
          </p>
          <div className={"contact-meta"}>
            <span className={"mono"}>{"DIRECT CONTACT"}</span>
            <div className={"v3-socials"} aria-label={"SOLVIXY social media"}>
              <a
                href={"https://www.facebook.com/share/1F2hRYV6Mt/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Facebook"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M14 8h3V4h-3c-4 0-6 2-6 6v2H5v4h3v8h4v-8h4l1-4h-5v-2c0-1.4.6-2 2-2z"
                    }
                  ></path>
                </svg>
                <span>{"Facebook"}</span>
              </a>
              <a
                href={
                  "https://www.tiktok.com/@solvixy.site?_r=1&_t=ZS-9CGRjnMx1aZ"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on TikTok"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M15 2h4c.3 3 2 4.7 5 5v4a11 11 0 0 1-5-1.8V17a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3z"
                    }
                  ></path>
                </svg>
                <span>{"TikTok"}</span>
              </a>
              <a
                href={
                  "https://www.instagram.com/solvixy.site?utm_source=qr&dmpr=Z3FwaGljaThlMWRt"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Instagram"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"5"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></rect>
                  <circle
                    cx={"12"}
                    cy={"12"}
                    r={"4"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></circle>
                  <circle
                    cx={"17.5"}
                    cy={"6.8"}
                    r={"1.2"}
                    fill={"currentColor"}
                  ></circle>
                </svg>
                <span>{"Instagram"}</span>
              </a>
              <a
                href={"https://www.linkedin.com/company/solvixy/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on LinkedIn"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M3 8h4v13H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 2m5 6h4v2c1-1.4 2.3-2.2 4-2.2 3.7 0 4 2.8 4 6V21h-4v-6c0-1.5-.1-3.3-2-3.3s-2 1.8-2 3.3v6h-4z"
                    }
                  ></path>
                </svg>
                <span>{"LinkedIn"}</span>
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Section13() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / About Us"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"mini-line"}></span>
        {"About Us"}
      </div>
      <h1>
        {"Engineering with purpose"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Multidisciplinary engineering, built around the needs of your business."
        }
      </p>
    </motion.section>
  );
}

function Section14() {
  return (
    <section className={"section overview"} id={"about"}>
      <div className={"wrap overview-grid"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"01"}</span>
            <span className={"mini-line"}></span>
            {"WHO WE ARE"}
          </div>
          <h2>{"Engineering across disciplines."}</h2>
        </div>
        <div className={"overview-right"}>
          <h3>{"Technology built around your business."}</h3>
          <p>
            {
              "SOLVIXY brings together software engineering, digital product development and intelligent systems to turn business challenges into practical technology. We look at the whole problem — not just the code."
            }
          </p>
          <div className={"metric-grid"}>
            <div className={"metric"}>
              <strong>{"5+"}</strong>
              <span>{"Completed projects"}</span>
            </div>

            <div className={"metric"}>
              <strong>{"2"}</strong>
              <span>{"Client projects"}</span>
            </div>

            <div className={"metric"}>
              <strong>{"3"}</strong>
              <span>{"Technical disciplines"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section15() {
  return (
    <section className={"section dark"} id={"why"}>
      <div className={"wrap why-grid brand-callout"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"07"}</span>
            <span className={"mini-line"}></span>
            {"THE SOLVIXY APPROACH"}
          </div>
          <h2>{"Technology is the means. Your business is the point."}</h2>
        </div>
        <div className={"why-items"}>
          <article>
            <span className={"mono"}>{"01"}</span>
            <div>
              <h3>{"Multidisciplinary expertise"}</h3>
              <p>
                {
                  "Bring complementary technical perspectives to a single business challenge."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"02"}</span>
            <div>
              <h3>{"Business-driven development"}</h3>
              <p>
                {
                  "Start with what the solution needs to achieve, not a predetermined technology."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"03"}</span>
            <div>
              <h3>{"Scalable engineering"}</h3>
              <p>
                {
                  "Consider maintainability and future needs as part of the architecture."
                }
              </p>
            </div>
          </article>
          <article>
            <span className={"mono"}>{"04"}</span>
            <div>
              <h3>{"End-to-end collaboration"}</h3>
              <p>
                {
                  "Keep requirements, design, development and delivery connected."
                }
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Section16() {
  return (
    <section className={"section wrap"} id={"technology"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>
          <span className={"index"}>{"06"}</span>
          <span className={"mini-line"}></span>
          {"OUR TOOLKIT"}
        </div>
        <h2>{"The right tools for the right challenge."}</h2>
        <p>
          {
            "Engineering choices follow the product requirements. The confirmed company technology inventory is awaiting approval."
          }
        </p>
      </div>
      <div className={"tech-grid"}>
        <article>
          <span className={"mono muted"}>{"01"}</span>
          <h3>{"Frontend"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"02"}</span>
          <h3>{"Backend"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"03"}</span>
          <h3>{"Mobile"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"04"}</span>
          <h3>{"AI & Data Science"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"05"}</span>
          <h3>{"Cybersecurity"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"06"}</span>
          <h3>{"Databases"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"07"}</span>
          <h3>{"Cloud & DevOps"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
        <article>
          <span className={"mono muted"}>{"08"}</span>
          <h3>{"Design & Collaboration"}</h3>
          <span className={"pending-text"}>{"Stack details pending"}</span>
        </article>
      </div>
    </section>
  );
}

function Section17() {
  return (
    <section className={"section contact brand-callout"} id={"contact"}>
      <div className={"wrap contact-grid"}>
        <div>
          <div className={"eyebrow"}>
            <span className={"index"}>{"10"}</span>
            <span className={"mini-line"}></span>
            {"START A CONVERSATION"}
          </div>
          <h2>
            {"Have a challenge?"}
            <br />
            {"Let's engineer"}
            <br />
            {"the solution"}
            <span className={"lime-dot"}>{"."}</span>
          </h2>
          <p>
            {
              "Tell us what you're working on and what you want to achieve. The right solution begins with the right conversation."
            }
          </p>
          <div className={"contact-meta"}>
            <span className={"mono"}>{"DIRECT CONTACT"}</span>
            <div className={"v3-socials"} aria-label={"SOLVIXY social media"}>
              <a
                href={"https://www.facebook.com/share/1F2hRYV6Mt/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Facebook"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M14 8h3V4h-3c-4 0-6 2-6 6v2H5v4h3v8h4v-8h4l1-4h-5v-2c0-1.4.6-2 2-2z"
                    }
                  ></path>
                </svg>
                <span>{"Facebook"}</span>
              </a>
              <a
                href={
                  "https://www.tiktok.com/@solvixy.site?_r=1&_t=ZS-9CGRjnMx1aZ"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on TikTok"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M15 2h4c.3 3 2 4.7 5 5v4a11 11 0 0 1-5-1.8V17a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3z"
                    }
                  ></path>
                </svg>
                <span>{"TikTok"}</span>
              </a>
              <a
                href={
                  "https://www.instagram.com/solvixy.site?utm_source=qr&dmpr=Z3FwaGljaThlMWRt"
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on Instagram"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"5"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></rect>
                  <circle
                    cx={"12"}
                    cy={"12"}
                    r={"4"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                  ></circle>
                  <circle
                    cx={"17.5"}
                    cy={"6.8"}
                    r={"1.2"}
                    fill={"currentColor"}
                  ></circle>
                </svg>
                <span>{"Instagram"}</span>
              </a>
              <a
                href={"https://www.linkedin.com/company/solvixy/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"SOLVIXY on LinkedIn"}
              >
                <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M3 8h4v13H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 2m5 6h4v2c1-1.4 2.3-2.2 4-2.2 3.7 0 4 2.8 4 6V21h-4v-6c0-1.5-.1-3.3-2-3.3s-2 1.8-2 3.3v6h-4z"
                    }
                  ></path>
                </svg>
                <span>{"LinkedIn"}</span>
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Section18() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / SERVICES"}
      </Link>
      <div className={"eyebrow"}>
                <span className={"mini-line"}></span>
        {"SERVICES"}
      </div>
      <h1>
        {"Build the right solution"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Explore the capabilities that bring digital products and connected systems to life."
        }
      </p>
    </motion.section>
  );
}

function Section19() {
  return (
    <section className={"section neutral"} id={"faq"}>
      <div className={"wrap faq-layout"}>
        <div className={"section-heading"}>
          <div className={"eyebrow"}>
            <span className={"index"}>{"09"}</span>
            <span className={"mini-line"}></span>
            {"GOOD TO KNOW"}
          </div>
          <h2>{"Questions before we begin."}</h2>
          <p>{"A few things worth discussing before starting a project."}</p>
        </div>
        <FAQ />
      </div>
    </section>
  );
}

function Section20() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / PORTFOLIO"}
      </Link>
      <div className={"eyebrow"}>
        {/*         <span className={"mini-line"}></span> */}
        {"PORTFOLIO"}
      </div>
      <h1>
        {"Our work, in practice"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Explore real client projects and independently developed concepts that demonstrate our approach to design, engineering and digital problem-solving."
        }
      </p>
    </motion.section>
  );
}

function Section21() {
  return (
    <section className={"section dark"} id={"projects"}>
      <div className={"wrap"}>
        <div className={"split-heading"}>
          <div className={"section-heading"}>
            <div className={"eyebrow"}>
              <span className={"index"}>{"04"}</span>
              <span className={"mini-line"}></span>
              {"01 / CLIENT PROJECTS"}
            </div>
            <h2 className={"project-group-title"}>
              {"Real projects. Real business needs."}
            </h2>
            <p>
              {
                "Explore digital solutions developed for real businesses, from initial requirements to implemented products."
              }
            </p>
          </div>
          <span className={"mono dark-muted"}>{"REAL CLIENT WORK"}</span>
        </div>
        <ProjectCards showConceptIntro={true} />
      </div>
    </section>
  );
}

function Section22() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / CONTACT"}
      </Link>
      <div className={"eyebrow"}>
                <span className={"mini-line"}></span>
        {"CONTACT"}
      </div>
      <h1>
        {"Make your next move"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Let's discuss the challenge, scope and technology behind your next project."
        }
      </p>
    </motion.section>
  );
}

function Section23() {
  const [language, setLanguage] = useState<"en" | "ar">("en");

  useEffect(() => {
    try {
      setLanguage(
        localStorage.getItem("solvixy-privacy-language") === "ar" ? "ar" : "en",
      );
    } catch {
      // Language preference remains available for the current session.
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("solvixy-privacy-language", language);
    } catch {
      // Language preference remains available for the current session.
    }
  }, [language]);

  const isArabic = language === "ar";

  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/"}>
          {isArabic ? "الرئيسية / الشؤون القانونية" : "Home / LEGAL"}
        </Link>

        <div className={"eyebrow"}>
                    <span className={"mini-line"}></span>
          {"LEGAL"}
        </div>

        <div className={"legal-heading-row"}>
          <h1>
            {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
            <span className={"lime-dot"}>{"."}</span>
          </h1>

          <div
            className={"legal-language-switch"}
            aria-label="Document language"
            dir="ltr"
          >
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <span>{"|"}</span>
            <button
              type="button"
              className={language === "ar" ? "active" : ""}
              onClick={() => setLanguage("ar")}
              aria-pressed={language === "ar"}
            >
              AR
            </button>
          </div>
        </div>

        <p>
          {isArabic
            ? "توضح هذه السياسة كيفية تعامل Solvixy مع البيانات الشخصية عند استخدام موقعنا أو التواصل معنا بشأن خدماتنا."
            : "This policy explains how Solvixy handles personal data when you visit our website or contact us about our services."}
        </p>
      </motion.section>

      <section
        className={"wrap section legal legal-document"}
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
      >
        <div className={"legal-updated"}>
          {isArabic ? "آخر تحديث: ديسمبر 2026" : "Last updated: December 2026"}
        </div>

        {isArabic ? (
          <>
            <article>
              <h2>1. مقدمة ونطاق السياسة</h2>
              <p>
                في SOLVIXY، نحرص على التعامل بمسؤولية وشفافية مع البيانات
                الشخصية التي قد تشاركها معنا عند زيارة موقعنا الإلكتروني أو
                التواصل معنا بشأن خدماتنا.
              </p>
              <p>
                توضح هذه السياسة أنواع البيانات التي قد نتلقاها، وكيفية
                استخدامها ومشاركتها والاحتفاظ بها، وحقوقك المتعلقة بها. ويُراعى
                في ذلك قانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020
                واللوائح والقرارات المعمول بها.
              </p>
              <p>
                لا يعني استخدام الموقع وحده موافقتك على معالجة غير ضرورية
                للبيانات. وعندما تتطلب المعالجة موافقة مستقلة، سنطلبها بالطريقة
                المناسبة.
              </p>
            </article>

            <article>
              <h2>2. البيانات التي نتعامل معها</h2>
              <p>قد نتلقى الفئات التالية من البيانات بحسب طريقة تواصلك معنا:</p>
              <ul>
                <li>
                  <strong>بيانات التواصل:</strong> الاسم، والبريد الإلكتروني،
                  ورقم الهاتف، واسم الشركة أو المنشأة، والمسمى الوظيفي إذا
                  قدمتها طواعيةً.
                </li>
                <li>
                  <strong>بيانات الاستفسارات والمشاريع:</strong> وصف المشروع،
                  والمتطلبات الفنية، والميزانية التقديرية إن ذكرتها، وأي ملفات
                  أو مستندات تختار مشاركتها معنا.
                </li>
                <li>
                  <strong>البيانات التقنية الأساسية:</strong> قد يتلقى مزود
                  الاستضافة أو البنية التحتية بيانات تقنية ضرورية لتوصيل الموقع
                  وتشغيله، مثل عنوان IP ومعلومات الطلب والمتصفح، وفقًا لما توفره
                  إعدادات الخدمة المستخدمة.
                </li>
              </ul>
              <p>
                لا نطلب من خلال الموقع بيانات شخصية حساسة أو بيانات صحية أو
                مالية. يُرجى عدم إرسال هذه البيانات إلينا إلا إذا كانت ضرورية
                لمشروع محدد وتم الاتفاق على وسيلة مناسبة وآمنة للتعامل معها.
              </p>
            </article>

            <article>
              <h2>3. كيفية استخدام البيانات</h2>
              <p>قد نستخدم البيانات التي تقدمها للأغراض التالية:</p>
              <ul>
                <li>الرد على الاستفسارات وطلبات التواصل.</li>
                <li>فهم متطلبات المشاريع وإعداد عروض الأسعار والمقترحات.</li>
                <li>التواصل بشأن المشاريع والخدمات التي طلبتها.</li>
                <li>تنسيق تنفيذ الخدمات والدعم المتفق عليه مع العملاء.</li>
                <li>حماية الموقع والتعامل مع الأعطال أو إساءة الاستخدام.</li>
                <li>الوفاء بالالتزامات القانونية عند انطباقها.</li>
              </ul>
              <p>
                لا نبيع بياناتك الشخصية أو نؤجرها أو نتاجر بها. ولا نستخدم
                بيانات التواصل لإرسال رسائل تسويقية غير مطلوبة.
              </p>
            </article>

            <article>
              <h2>4. نموذج التواصل وWhatsApp</h2>
              <p>
                نموذج التواصل الموجود على الموقع لا يرسل بياناتك تلقائيًا إلى
                خادم أو قاعدة بيانات تابعة لنا. عند استخدامه، يتم تجهيز رسالة
                بناءً على المعلومات التي أدخلتها، ثم توجيهك إلى WhatsApp لإكمال
                عملية التواصل.
              </p>
              <p>
                لا تتم مشاركة الرسالة عبر WhatsApp إلا بعد مراجعتك لها وضغطك على
                زر الإرسال داخل التطبيق أو الموقع. وتخضع أي بيانات ترسلها بعد
                ذلك لسياسات وشروط WhatsApp والجهة المشغلة للخدمة.
              </p>
              <p>
                يُرجى مراجعة سياسة الخصوصية الخاصة بـWhatsApp قبل إرسال أي
                معلومات من خلاله.
              </p>
            </article>

            <article>
              <h2>5. ملفات تعريف الارتباط والتخزين المحلي</h2>
              <p>
                لا نستخدم حاليًا أدوات تحليل سلوكي أو إعلانات أو تقنيات تتبع
                لأغراض إنشاء ملفات تعريف للزوار.
              </p>
              <p>
                يستخدم الموقع التخزين المحلي في متصفحك (localStorage) لحفظ
                اختيارك بين الوضع الداكن والوضع الفاتح، حتى يظل اختيارك متاحًا
                عند زيارتك مرة أخرى. هذه الوظيفة مخصصة لتفضيل العرض ولا تُستخدم
                من جانبنا لتتبع نشاطك عبر المواقع.
              </p>
              <p>
                قد يستخدم مزود الاستضافة تقنيات تشغيلية ضرورية لتقديم الموقع
                وحمايته وفقًا لشروطه وسياساته.
              </p>
            </article>

            <article>
              <h2>6. مشاركة البيانات مع أطراف أخرى</h2>
              <p>
                لا نشارك البيانات الشخصية إلا بالقدر اللازم لتحقيق الغرض الذي
                قُدمت من أجله، وقد يشمل ذلك:
              </p>
              <ul>
                <li>مزود استضافة الموقع والبنية التحتية اللازمة لتشغيله.</li>
                <li>WhatsApp عندما تختار إرسال رسالة من خلاله.</li>
                <li>
                  الجهات العامة أو القضائية إذا كان الإفصاح مطلوبًا بموجب
                  القانون أو أمر صادر من جهة مختصة.
                </li>
              </ul>
              <p>
                قد تتم معالجة البيانات بواسطة مزودي خدمات خارج مصر وفقًا للبنية
                التحتية ومواقع خوادمهم وسياساتهم. ويجب مراعاة المتطلبات
                القانونية واجبة التطبيق عند حدوث أي نقل للبيانات عبر الحدود.
              </p>
            </article>

            <article>
              <h2>7. أمن المعلومات والاحتفاظ بالبيانات</h2>
              <p>
                نتعامل مع البيانات بمسؤولية، ونسعى إلى قصر الوصول إليها على
                الأشخاص الذين يحتاجون إليها لأغراض العمل. ومع ذلك، لا يمكن ضمان
                أمان أي وسيلة نقل أو تخزين إلكترونية بصورة مطلقة.
              </p>
              <p>
                لا نحتفظ ببيانات التواصل التي تصلنا إلا للمدة اللازمة للرد على
                الاستفسار أو متابعة المشروع أو الوفاء بالتزام قانوني أو تعاقدي
                واجب التطبيق. وبعد انتهاء الحاجة إليها، نتخذ خطوات مناسبة لحذفها
                أو التخلص منها، ما لم يتطلب القانون الاحتفاظ بها.
              </p>
            </article>

            <article>
              <h2>8. حقوقك المتعلقة بالبيانات الشخصية</h2>
              <p>
                وفقًا للقانون المصري المعمول به وبحسب انطباقه على المعالجة، قد
                يكون لك الحق في:
              </p>
              <ul>
                <li>معرفة البيانات الشخصية المتعلقة بك وطلب الوصول إليها.</li>
                <li>طلب تصحيح البيانات غير الدقيقة أو استكمالها.</li>
                <li>
                  طلب محو البيانات أو تقييد معالجتها في الحالات المقررة قانونًا.
                </li>
                <li>سحب الموافقة عندما تكون المعالجة قائمة على موافقتك.</li>
                <li>ممارسة أي حقوق أخرى يقررها القانون واجب التطبيق.</li>
              </ul>
              <p>
                لممارسة هذه الحقوق أو للاستفسار عن بياناتك، يمكنك التواصل معنا
                عبر البريد الإلكتروني الموضح في نهاية هذه السياسة. وقد نطلب
                معلومات إضافية معقولة للتحقق من هويتك قبل تنفيذ الطلب.
              </p>
            </article>

            <article>
              <h2>9. خصوصية مشاريع العملاء وعرض الأعمال</h2>
              <p>
                قد نرغب في الإشارة إلى المشاريع التي ننفذها ضمن سابقة أعمالنا
                المهنية. ولا يعني ذلك أن لنا حقًا مطلقًا في نشر معلومات العميل
                أو بيانات مستخدميه.
              </p>
              <p>
                لا نعرض لقطات شاشة أو تسجيلات أو دراسات حالة تكشف بيانات شخصية
                أو مالية أو معلومات سرية. ويكون استخدام المواد التي يمكن أن تكشف
                هوية العميل أو تفاصيل مشروعه خاضعًا لموافقته أو لاتفاق مكتوب بين
                الطرفين.
              </p>
              <p>
                إذا وُجدت اتفاقية عدم إفصاح (NDA)، فتُراعى أحكامها فيما يتعلق
                بسرية المشروع واستخدام مواده.
              </p>
            </article>

            <article>
              <h2>10. التعديلات على هذه السياسة</h2>
              <p>
                قد نحدّث هذه السياسة عند تغير طريقة تشغيل الموقع أو الخدمات أو
                المتطلبات القانونية. وسيُنشر الإصدار المحدّث على هذه الصفحة مع
                تعديل تاريخ آخر تحديث.
              </p>
            </article>

            <article>
              <h2>11. التواصل معنا</h2>
              <p>
                إذا كانت لديك أسئلة حول هذه السياسة أو ترغب في ممارسة حقوقك
                المتعلقة بالبيانات، يمكنك التواصل عبر:
              </p>
              <p>
                البريد الإلكتروني:{" "}
                <a href="mailto:solvixy.site@gmail.com">
                  solvixy.site@gmail.com
                </a>
              </p>
              <p>الإسكندرية، جمهورية مصر العربية.</p>
            </article>
          </>
        ) : (
          <>
            <article>
              <h2>1. Introduction and Scope</h2>
              <p>
                At SOLVIXY, we aim to handle personal data responsibly and
                transparently when you visit our website or contact us about our
                services.
              </p>
              <p>
                This policy explains the types of data we may receive, how we
                use, share and retain it, and the rights you may have in
                relation to it. We take into account Egyptian Personal Data
                Protection Law No. 151 of 2020 and applicable regulations and
                decisions.
              </p>
              <p>
                Merely visiting the website does not mean that you consent to
                unnecessary processing. Where separate consent is required, we
                will seek it through an appropriate method.
              </p>
            </article>

            <article>
              <h2>2. Data We Handle</h2>
              <p>
                Depending on how you interact with us, we may receive the
                following categories of data:
              </p>
              <ul>
                <li>
                  <strong>Contact information:</strong> Your name, email
                  address, phone number, company or organization name, and job
                  title, if voluntarily provided.
                </li>
                <li>
                  <strong>Inquiry and project information:</strong> Project
                  descriptions, technical requirements, estimated budget if
                  provided, and files or documents you choose to share with us.
                </li>
                <li>
                  <strong>Basic technical data:</strong> Our hosting or
                  infrastructure provider may receive technical information
                  necessary to deliver and operate the website, such as IP
                  address, request information, and browser details, depending
                  on the service configuration.
                </li>
              </ul>
              <p>
                We do not request sensitive personal, health, or financial
                information through this website. Please do not send such
                information unless it is necessary for a specific project and an
                appropriate handling method has been agreed upon.
              </p>
            </article>

            <article>
              <h2>3. How We Use Data</h2>
              <p>We may use information you provide to:</p>
              <ul>
                <li>Respond to inquiries and contact requests.</li>
                <li>
                  Understand project requirements and prepare proposals and
                  quotations.
                </li>
                <li>Communicate about projects and services you request.</li>
                <li>Coordinate agreed services and client support.</li>
                <li>
                  Protect the website and address technical issues or misuse.
                </li>
                <li>Comply with applicable legal obligations.</li>
              </ul>
              <p>
                We do not sell, rent, or trade your personal data. We do not use
                contact details to send unsolicited marketing messages.
              </p>
            </article>

            <article>
              <h2>4. Contact Form and WhatsApp</h2>
              <p>
                The contact form on this website does not automatically submit
                your information to a server or database operated by us. When
                you use it, a message is prepared using the information you
                enter, and you are then redirected to WhatsApp to continue the
                conversation.
              </p>
              <p>
                The message is not shared through WhatsApp until you review it
                and press the send button within the application or website. Any
                information you send thereafter is subject to WhatsApp's terms
                and privacy policy.
              </p>
              <p>
                Please review WhatsApp's privacy policy before sending
                information through that service.
              </p>
            </article>

            <article>
              <h2>5. Cookies and Local Storage</h2>
              <p>
                We do not currently use behavioral analytics, advertising tools,
                or tracking technologies to profile website visitors.
              </p>
              <p>
                This website uses your browser's local storage to remember your
                dark or light theme preference, so your choice remains available
                on future visits. This functionality is used for display
                preferences and is not used by us to track your activity across
                websites.
              </p>
              <p>
                Our hosting provider may use operational technologies necessary
                to deliver and protect the website under its own terms and
                policies.
              </p>
            </article>

            <article>
              <h2>6. Sharing Data with Other Parties</h2>
              <p>
                We only share personal data to the extent necessary for the
                purpose for which it was provided. This may include:
              </p>
              <ul>
                <li>The website hosting and infrastructure provider.</li>
                <li>WhatsApp, when you choose to send a message through it.</li>
                <li>
                  Public or judicial authorities where disclosure is required by
                  law or a competent authority.
                </li>
              </ul>
              <p>
                Service providers may process data outside Egypt depending on
                their infrastructure, server locations, and policies. Applicable
                legal requirements must be considered where personal data is
                transferred across borders.
              </p>
            </article>

            <article>
              <h2>7. Information Security and Data Retention</h2>
              <p>
                We handle information responsibly and aim to limit access to
                people who need it for business purposes. However, no electronic
                transmission or storage method can be guaranteed to be
                completely secure.
              </p>
              <p>
                We retain contact information received by us only for as long as
                necessary to respond to an inquiry, manage a project, or comply
                with an applicable legal or contractual obligation. When it is
                no longer needed, we take appropriate steps to delete or dispose
                of it unless retention is required by law.
              </p>
            </article>

            <article>
              <h2>8. Your Personal Data Rights</h2>
              <p>
                Subject to applicable Egyptian law and the circumstances of the
                processing, you may have the right to:
              </p>
              <ul>
                <li>
                  Know about and request access to personal data relating to
                  you.
                </li>
                <li>Request correction or completion of inaccurate data.</li>
                <li>
                  Request erasure or restriction of processing where legally
                  available.
                </li>
                <li>
                  Withdraw consent where processing is based on your consent.
                </li>
                <li>Exercise other rights granted by applicable law.</li>
              </ul>
              <p>
                To exercise these rights or ask about your data, contact us
                using the email address at the end of this policy. We may
                request reasonable additional information to verify your
                identity before processing a request.
              </p>
            </article>

            <article>
              <h2>9. Client Project Privacy and Portfolio Use</h2>
              <p>
                We may wish to refer to projects we have completed as part of
                our professional portfolio. This does not give us an
                unrestricted right to publish client information or data
                belonging to their users.
              </p>
              <p>
                We do not display screenshots, recordings, or case studies that
                reveal personal, financial, or confidential information. Use of
                materials that may identify a client or disclose project details
                is subject to the client's consent or a written agreement
                between the parties.
              </p>
              <p>
                Where a Non-Disclosure Agreement (NDA) exists, its provisions
                govern the confidentiality and use of project materials.
              </p>
            </article>

            <article>
              <h2>10. Changes to This Policy</h2>
              <p>
                We may update this policy when our website operations, services,
                or legal requirements change. The updated version will be
                published on this page with a revised last-updated date.
              </p>
            </article>

            <article>
              <h2>11. Contact Us</h2>
              <p>
                If you have questions about this policy or wish to exercise your
                data rights, you can contact us at:
              </p>
              <p>
                Email:{" "}
                <a href="mailto:solvixy.site@gmail.com">
                  solvixy.site@gmail.com
                </a>
              </p>
              <p>Alexandria, Arab Republic of Egypt.</p>
            </article>
          </>
        )}
      </section>
    </>
  );
}

function Section24() {
  return null;
}

function Section25() {
  const [language, setLanguage] = useState<"en" | "ar">("en");

  useEffect(() => {
    try {
      setLanguage(
        localStorage.getItem("solvixy-terms-language") === "ar" ? "ar" : "en",
      );
    } catch {
      // Language preference remains available for the current session.
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("solvixy-terms-language", language);
    } catch {
      // Language preference remains available for the current session.
    }
  }, [language]);

  const isArabic = language === "ar";

  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/"}>
          {isArabic ? "الرئيسية / الشؤون القانونية" : "Home / LEGAL"}
        </Link>

        <div className={"eyebrow"}>
                    <span className={"mini-line"}></span>
          {"LEGAL"}
        </div>

        <div className={"legal-heading-row"}>
          <h1>
            {isArabic ? "شروط الخدمة" : "Terms of Service"}
            <span className={"lime-dot"}>{"."}</span>
          </h1>

          <div
            className={"legal-language-switch"}
            aria-label="Document language"
            dir="ltr"
          >
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <span>{"|"}</span>
            <button
              type="button"
              className={language === "ar" ? "active" : ""}
              onClick={() => setLanguage("ar")}
              aria-pressed={language === "ar"}
            >
              AR
            </button>
          </div>
        </div>

        <p>
          {isArabic
            ? "توضح هذه الشروط القواعد العامة التي تنظم استخدام موقع Solvixy وطلب الخدمات المقدمة من خلاله."
            : "These terms describe the general conditions governing your use of the Solvixy website and the services requested through it."}
        </p>
      </motion.section>

      <section
        className={"wrap section legal legal-document"}
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
      >
        <div className={"legal-updated"}>
          {isArabic ? "آخر تحديث: ديسمبر 2026" : "Last updated: December 2026"}
        </div>

        {isArabic ? (
          <>
            <article>
              <h2>1. القبول ونطاق التطبيق</h2>
              <p>
                باستخدام هذا الموقع أو التواصل مع Solvixy لطلب إحدى خدماتها،
                فإنك تقر بأنك قرأت هذه الشروط وفهمت إطارها العام. إذا كنت لا
                توافق عليها، يُرجى عدم استخدام الموقع أو طلب الخدمات من خلاله.
              </p>
              <p>
                تشير تسمية "Solvixy" في هذه الشروط إلى الاسم المستخدم لتقديم
                الموقع والخدمات المرتبطة به، ولا تمثل بذاتها إقرارًا بأن هذا
                الاسم يعود إلى شركة أو كيان قانوني مسجل.
              </p>
              <p>
                إذا تم الاتفاق على مشروع أو خدمة، فإن عرض السعر أو الاتفاق
                المكتوب الخاص بالمشروع يحدد نطاق العمل والتفاصيل التجارية
                والتنفيذية، وتُقرأ هذه الشروط معه. وعند وجود تعارض، تسود الأحكام
                الخاصة المتفق عليها كتابةً بالنسبة إلى ذلك المشروع.
              </p>
            </article>

            <article>
              <h2>2. نطاق الخدمات</h2>
              <p>
                تشمل الخدمات التي قد يتم تقديمها، وفقًا لطبيعة كل مشروع والقدرات
                المتاحة والاتفاق المكتوب:
              </p>
              <ul>
                <li>تصميم وتطوير المواقع الإلكترونية وصفحات الهبوط.</li>
                <li>تحليل البيانات وإعداد التقارير ولوحات المعلومات (BI).</li>
                <li>
                  حلول الأتمتة والأدوات المدعومة بالذكاء الاصطناعي عند الاتفاق
                  عليها بشكل مستقل.
                </li>
              </ul>
              <p>
                تختلف تفاصيل كل خدمة ومدى توفرها بحسب متطلبات المشروع. ولا يُعد
                ذكر أي خدمة على الموقع ضمانًا بقبول كل طلب أو بتوفر تنفيذ معين
                قبل مراجعة المتطلبات والاتفاق كتابةً.
              </p>
            </article>

            <article>
              <h2>3. العروض والاتفاق على المشاريع</h2>
              <p>
                تُقدَّم عروض الأسعار والمقترحات بناءً على المعلومات والمتطلبات
                التي يوفرها العميل. ويجب أن يوضح الاتفاق المكتوب، بحسب طبيعة
                المشروع، نطاق العمل والمخرجات والجدول الزمني والرسوم وطريقة
                الدفع وأي شروط خاصة.
              </p>
              <p>
                لا يبدأ تنفيذ المشروع إلا بعد قبول العرض أو الاتفاق كتابةً
                واستيفاء أي متطلبات بدء تم الاتفاق عليها، مثل الدفعة المقدمة أو
                توفير المواد اللازمة.
              </p>
              <p>
                أي طلبات إضافية أو تغييرات جوهرية خارج النطاق المتفق عليه قد
                تتطلب تعديل السعر والجدول الزمني، ولا تصبح جزءًا من المشروع إلا
                بعد موافقة الطرفين عليها كتابةً.
              </p>
            </article>

            <article>
              <h2>4. التزامات العميل</h2>
              <p>يلتزم العميل بما يلي:</p>
              <ul>
                <li>
                  تقديم معلومات ومتطلبات صحيحة وكاملة بالقدر اللازم لتنفيذ
                  المشروع.
                </li>
                <li>
                  توفير النصوص والصور والشعارات والملفات والتصاريح اللازمة في
                  المواعيد المتفق عليها.
                </li>
                <li>
                  التأكد من امتلاكه الحقوق أو التراخيص اللازمة للمواد التي
                  يقدمها.
                </li>
                <li>
                  مراجعة المخرجات وتقديم الملاحظات والموافقات خلال الفترات
                  المتفق عليها.
                </li>
                <li>
                  عدم طلب استخدام مواد أو أنشطة تنتهك حقوق الغير أو القوانين
                  المعمول بها.
                </li>
                <li>المحافظة على سرية بيانات الدخول والصلاحيات التي تخصه.</li>
              </ul>
              <p>
                قد يؤدي التأخر في توفير المعلومات أو الموافقات أو المواد
                المطلوبة إلى تعديل الجدول الزمني للمشروع.
              </p>
            </article>

            <article>
              <h2>5. الرسوم والمدفوعات والمصروفات</h2>
              <p>
                يتم تحديد الأسعار والعملة والدفعات ومواعيد استحقاقها في عرض
                السعر أو الاتفاق المكتوب الخاص بكل مشروع.
              </p>
              <p>
                لا تُعد أي رسوم خاصة بخدمات أو اشتراكات أو تراخيص أطراف خارجية،
                مثل الاستضافة أو النطاقات أو الخدمات المدفوعة أو واجهات البرمجة
                (APIs)، مشمولة في سعر المشروع إلا إذا نص الاتفاق على ذلك صراحةً.
              </p>
              <p>
                لا يتم الالتزام بمصروفات إضافية نيابةً عن العميل دون توضيحها
                والحصول على موافقته المسبقة.
              </p>
              <p>
                في حالة الإلغاء أو إنهاء المشروع، تتم تسوية المبالغ وفقًا
                للاتفاق المكتوب، مع مراعاة قيمة الأعمال المنفذة فعليًا
                والمصروفات التي تم الالتزام بها والمبالغ المستحقة، وأي حقوق أو
                التزامات يفرضها القانون واجب التطبيق. ولا تُفسر هذه الشروط على
                أنها تلغي أي حق قانوني في استرداد المبالغ.
              </p>
            </article>

            <article>
              <h2>6. الملكية الفكرية وحقوق الاستخدام</h2>
              <p>
                تظل المواد والعلامات التجارية والمحتويات التي يقدمها العميل
                ملكًا له أو لأصحاب الحقوق فيها، ويمنح العميل الإذن اللازم
                باستخدامها بالقدر المطلوب لتنفيذ المشروع.
              </p>
              <p>
                تظل الأدوات والأكواد والمكونات والقوالب وأساليب العمل التي طُورت
                أو امتلكت قبل المشروع، أو التي تُستخدم بصورة عامة في مشاريع
                متعددة، ملكًا لأصحاب حقوقها، ما لم يُتفق كتابةً على خلاف ذلك.
              </p>
              <p>
                بعد سداد كامل المستحقات، تنتقل حقوق استخدام أو ملكية المخرجات
                المخصصة للعميل وفقًا لما يحدده الاتفاق الخاص بالمشروع. ولا يشمل
                ذلك تلقائيًا الأكواد أو المكونات السابقة أو البرمجيات مفتوحة
                المصدر أو خدمات ومكونات الأطراف الثالثة.
              </p>
              <p>
                لا يُعد تسليم الشفرة المصدرية أو ملفات التصميم القابلة للتحرير
                أو بيانات الدخول أو حسابات الخدمات الخارجية جزءًا تلقائيًا من كل
                مشروع؛ يجب تحديد ما سيتم تسليمه في الاتفاق المكتوب.
              </p>
              <p>
                تخضع مكونات الأطراف الثالثة والبرمجيات مفتوحة المصدر لتراخيصها
                وشروط استخدامها الخاصة.
              </p>
            </article>

            <article>
              <h2>7. عرض الأعمال ونسبة التنفيذ</h2>
              <p>
                لا يتم إضافة اسم العميل أو شعاره أو صور مشروعه أو تفاصيله إلى
                الموقع أو سابقة الأعمال أو المواد التسويقية إلا وفقًا لموافقة
                العميل أو لاتفاق مكتوب يسمح بذلك.
              </p>
              <p>
                يجب ألا يكشف أي عرض للمشروع عن بيانات شخصية أو معلومات سرية أو
                تفاصيل محمية بموجب اتفاقية عدم إفصاح (NDA).
              </p>
              <p>
                إذا اتفق الطرفان كتابةً على إضافة إشارة إلى Solvixy أو رابط
                للموقع ضمن المشروع، فيتم تنفيذ ذلك وفقًا لما تم الاتفاق عليه.
                ولا يُعد وجود هذه الإشارة التزامًا افتراضيًا على العميل ما لم
                ينص الاتفاق على ذلك.
              </p>
            </article>

            <article>
              <h2>8. الاستضافة والخدمات الخارجية</h2>
              <p>
                قد تعتمد بعض المشاريع على خدمات خارجية مثل الاستضافة وتسجيل
                النطاقات والتخزين وقواعد البيانات وواجهات البرمجة وخدمات البريد
                أو منصات التواصل.
              </p>
              <p>
                تخضع هذه الخدمات لشروط وسياسات وممارسات الجهات المقدمة لها، وقد
                تتطلب اشتراكات أو رسومًا منفصلة. ولا تتحكم Solvixy بصورة كاملة
                في توفر هذه الخدمات أو تغييراتها أو قرارات الجهات المشغلة لها.
              </p>
              <p>
                يتم تحديد مسؤولية إدارة الحسابات وتجديد الاشتراكات وتكاليف
                الخدمات الخارجية في الاتفاق الخاص بالمشروع.
              </p>
            </article>

            <article>
              <h2>9. الدعم والصيانة والتعديلات</h2>
              <p>
                لا تشمل خدمات التطوير دعمًا أو صيانة مستمرة أو تحديثات مستقبلية
                بصورة تلقائية، ما لم يتم الاتفاق على ذلك كتابةً.
              </p>
              <p>
                إذا تضمن الاتفاق فترة مراجعة أو ضمانًا لمعالجة عيوب التنفيذ،
                فتكون مدتها ونطاقها وآلية الإبلاغ عنها وفقًا لما ورد في الاتفاق.
                ولا تشمل هذه المعالجة عادةً التغييرات الجديدة أو الأعطال الناتجة
                عن تعديل العميل أو طرف خارجي أو خدمة لا تقع تحت سيطرتنا.
              </p>
              <p>
                يمكن الاتفاق على خدمات الدعم والصيانة والتطوير الإضافي بصورة
                مستقلة.
              </p>
            </article>

            <article>
              <h2>10. السرية وحماية المعلومات</h2>
              <p>
                يلتزم الطرفان بالتعامل مع المعلومات غير العامة التي يتم تبادلها
                لأغراض المشروع باعتبارها معلومات سرية، وعدم استخدامها خارج نطاق
                المشروع أو الإفصاح عنها دون إذن، باستثناء ما يتطلبه القانون أو
                ما تم الاتفاق عليه كتابةً.
              </p>
              <p>
                لا تشمل المعلومات السرية المعلومات التي أصبحت متاحة للجمهور دون
                مخالفة، أو التي كان الطرف المتلقي يعرفها بصورة مشروعة قبل
                استلامها، أو التي حصل عليها بصورة مستقلة ومشروعة.
              </p>
              <p>
                إذا وُجدت اتفاقية عدم إفصاح منفصلة، فتُطبق أحكامها على المعلومات
                التي تغطيها.
              </p>
            </article>

            <article>
              <h2>11. حدود المسؤولية</h2>
              <p>
                تُنفذ الخدمات وفقًا للنطاق والمتطلبات المتفق عليها، ويبذل
                القائمون على تنفيذها عناية مهنية معقولة. ومع ذلك، لا يمكن ضمان
                أن تكون جميع الخدمات أو الأنظمة خالية تمامًا من الأخطاء أو
                الانقطاعات أو متوافقة مع كل استخدام مستقبلي لم يتم الاتفاق عليه.
              </p>
              <p>
                لا نتحمل مسؤولية الأعطال أو الخسائر الناشئة عن خدمات الأطراف
                الثالثة أو استخدام العميل للمخرجات على نحو يخالف التعليمات أو
                التغييرات التي يجريها العميل أو أطراف أخرى دون موافقة.
              </p>
              <p>
                تُطبق حدود المسؤولية وأي تعويضات متفق عليها في الاتفاق الخاص
                بالمشروع، وذلك بالقدر الذي يسمح به القانون. ولا تهدف هذه الشروط
                إلى استبعاد أي مسؤولية لا يجوز استبعادها أو تقييدها قانونًا.
              </p>
            </article>

            <article>
              <h2>12. الإيقاف وإنهاء الاتفاق</h2>
              <p>
                يجوز لأي طرف طلب إنهاء المشروع وفقًا لشروط الإنهاء الواردة في
                الاتفاق المكتوب. وفي حال عدم وجود أحكام تفصيلية، تتم تسوية
                الأعمال المنفذة والمبالغ المستحقة والمصروفات التي تم الالتزام
                بها، مع مراعاة القانون واجب التطبيق.
              </p>
              <p>
                يجوز تعليق العمل عند وجود إخلال جوهري بالالتزامات المتفق عليها،
                بعد إخطار الطرف الآخر ومنحه فرصة معقولة لمعالجة الإخلال متى كان
                ذلك مناسبًا.
              </p>
            </article>

            <article>
              <h2>13. القانون واجب التطبيق وتسوية النزاعات</h2>
              <p>
                تخضع هذه الشروط والاتفاقات المتعلقة بالخدمات للقوانين المعمول
                بها في جمهورية مصر العربية، مع مراعاة قواعد الاختصاص القضائي
                الإلزامية وأي اتفاق مكتوب صحيح بين الطرفين.
              </p>
              <p>
                يسعى الطرفان أولًا إلى حل أي خلاف ينشأ عن الخدمات أو تفسير هذه
                الشروط وديًا. وإذا تعذر ذلك، يكون الفصل فيه أمام المحكمة المصرية
                المختصة وفقًا للقانون.
              </p>
            </article>

            <article>
              <h2>14. التعديلات على الشروط</h2>
              <p>
                يجوز تحديث هذه الشروط من وقت لآخر لتعكس التغييرات في الموقع أو
                الخدمات أو المتطلبات القانونية. ويُنشر الإصدار المحدّث على هذه
                الصفحة مع تعديل تاريخ آخر تحديث.
              </p>
              <p>
                لا تُعدل التغييرات المنشورة بأثر رجعي اتفاقًا خاصًا بمشروع سبق
                قبوله، إلا إذا اتفق الطرفان كتابةً على ذلك أو تطلب القانون
                خلافه.
              </p>
            </article>

            <article>
              <h2>15. التواصل معنا</h2>
              <p>
                لأي استفسار يتعلق بهذه الشروط أو بالخدمات، يمكنك التواصل معنا
                عبر:
              </p>
              <p>
                البريد الإلكتروني:{" "}
                <a href="mailto:solvixy.site@gmail.com">
                  solvixy.site@gmail.com
                </a>
              </p>
              <p>الإسكندرية، جمهورية مصر العربية.</p>
            </article>
          </>
        ) : (
          <>
            <article>
              <h2>1. Acceptance and Scope</h2>
              <p>
                By using this website or contacting Solvixy to request services,
                you acknowledge that you have read and understood the general
                framework of these terms. If you do not agree, please do not use
                the website or request services through it.
              </p>
              <p>
                The name "Solvixy" in these terms refers to the name used to
                present this website and its related services. Its use does not,
                by itself, represent a statement that Solvixy is a registered
                company or legal entity.
              </p>
              <p>
                If a project or service is agreed upon, its written proposal or
                agreement defines the scope, commercial terms, and
                implementation details. These terms should be read together with
                that agreement. In case of conflict, the project-specific
                written terms prevail for that project.
              </p>
            </article>

            <article>
              <h2>2. Scope of Services</h2>
              <p>
                Depending on the project, available capabilities, and written
                agreement, services may include:
              </p>
              <ul>
                <li>Website development and landing page creation.</li>
                <li>
                  Data analysis, reporting, and Business Intelligence (BI)
                  dashboards.
                </li>
                <li>
                  Automation and AI-assisted solutions where separately agreed.
                </li>
              </ul>
              <p>
                The details and availability of each service depend on the
                project requirements. Listing a service on this website does not
                guarantee acceptance of every request or delivery of a
                particular solution before the requirements have been reviewed
                and agreed in writing.
              </p>
            </article>

            <article>
              <h2>3. Proposals and Project Agreements</h2>
              <p>
                Proposals and quotations are prepared based on the information
                and requirements provided by the client. Depending on the
                project, the written agreement should specify the scope of work,
                deliverables, timeline, fees, payment terms, and any special
                conditions.
              </p>
              <p>
                Work begins only after the proposal or agreement has been
                accepted in writing and any agreed commencement requirements,
                such as an initial payment or delivery of required materials,
                have been met.
              </p>
              <p>
                Additional requests or material changes outside the agreed scope
                may require adjustments to the price and timeline. They become
                part of the project only after written approval by both parties.
              </p>
            </article>

            <article>
              <h2>4. Client Responsibilities</h2>
              <p>The client agrees to:</p>
              <ul>
                <li>
                  Provide accurate and reasonably complete project information
                  and requirements.
                </li>
                <li>
                  Provide the necessary text, images, logos, files, and
                  permissions on time.
                </li>
                <li>
                  Ensure they have the rights or licences needed for materials
                  they supply.
                </li>
                <li>
                  Review deliverables and provide feedback and approvals within
                  agreed periods.
                </li>
                <li>
                  Not request the use of materials or activities that violate
                  third-party rights or applicable laws.
                </li>
                <li>
                  Keep their login credentials and access permissions secure.
                </li>
              </ul>
              <p>
                Delays in providing information, materials, or approvals may
                result in changes to the project timeline.
              </p>
            </article>

            <article>
              <h2>5. Fees, Payments, and Expenses</h2>
              <p>
                Prices, currency, payment milestones, and due dates are
                specified in the quotation or written agreement for each
                project.
              </p>
              <p>
                Fees for third-party services or subscriptions, such as hosting,
                domains, paid tools, or APIs, are not included in the project
                price unless expressly stated in the agreement.
              </p>
              <p>
                No additional expenses will be committed on the client's behalf
                without explaining them and obtaining the client's prior
                approval.
              </p>
              <p>
                If a project is cancelled or terminated, payments will be
                settled according to the written agreement, taking into account
                work actually completed, committed expenses, amounts due, and
                any rights or obligations under applicable law. Nothing in these
                terms is intended to remove a legal right to a refund where one
                applies.
              </p>
            </article>

            <article>
              <h2>6. Intellectual Property and Usage Rights</h2>
              <p>
                Materials, trademarks, and content supplied by the client remain
                the property of the client or their respective rights holders.
                The client grants the permission necessary to use those
                materials for the purpose of carrying out the project.
              </p>
              <p>
                Tools, code, components, templates, and working methods
                developed or owned before a project, or used generally across
                multiple projects, remain the property of their respective
                rights holders unless otherwise agreed in writing.
              </p>
              <p>
                Upon full payment, ownership or usage rights in custom
                deliverables will transfer to the client as specified in the
                project agreement. This does not automatically include
                pre-existing materials, reusable components, open-source
                software, or third-party services and components.
              </p>
              <p>
                Delivery of source code, editable design files, credentials, or
                external service accounts is not automatically included in every
                project. The items to be delivered must be specified in the
                written agreement.
              </p>
              <p>
                Third-party components and open-source software remain subject
                to their own licences and terms of use.
              </p>
            </article>

            <article>
              <h2>7. Portfolio Use and Attribution</h2>
              <p>
                A client's name, logo, project images, or project details will
                only be added to our website, portfolio, or marketing materials
                where the client has consented or a written agreement permits
                such use.
              </p>
              <p>
                Any public presentation must not reveal personal data,
                confidential information, or details protected by a
                Non-Disclosure Agreement (NDA).
              </p>
              <p>
                If both parties agree in writing to include a Solvixy credit or
                website link within a project, it will be implemented according
                to that agreement. Such attribution is not an automatic client
                obligation unless expressly agreed.
              </p>
            </article>

            <article>
              <h2>8. Hosting and Third-Party Services</h2>
              <p>
                Some projects may rely on external services such as hosting,
                domain registration, storage, databases, APIs, email services,
                and social platforms.
              </p>
              <p>
                These services are subject to their providers' own terms,
                policies, and practices and may require separate subscriptions
                or fees. Solvixy does not have complete control over their
                availability, changes, or decisions.
              </p>
              <p>
                Responsibility for account management, subscription renewals,
                and third-party service costs will be specified in the relevant
                project agreement.
              </p>
            </article>

            <article>
              <h2>9. Support, Maintenance, and Revisions</h2>
              <p>
                Development services do not automatically include ongoing
                support, maintenance, or future updates unless agreed in
                writing.
              </p>
              <p>
                If the agreement includes a review period or a warranty for
                correcting implementation defects, its duration, scope, and
                reporting process will be governed by that agreement. Such
                corrections generally do not include new features or issues
                caused by changes made by the client or another party, or by
                services outside our control.
              </p>
              <p>
                Support, maintenance, and additional development can be agreed
                upon separately.
              </p>
            </article>

            <article>
              <h2>10. Confidentiality and Information Handling</h2>
              <p>
                Both parties agree to treat non-public information exchanged for
                a project as confidential, not to use it outside the project,
                and not to disclose it without permission, except where required
                by law or otherwise agreed in writing.
              </p>
              <p>
                Confidential information does not include information that
                becomes public without breach, was lawfully known to the
                receiving party before disclosure, or was independently and
                lawfully obtained.
              </p>
              <p>
                Where a separate Non-Disclosure Agreement (NDA) exists, its
                terms govern the information covered by it.
              </p>
            </article>

            <article>
              <h2>11. Limitation of Liability</h2>
              <p>
                Services are performed according to the agreed scope and
                requirements, using reasonable professional care. However, no
                service or system can be guaranteed to be entirely free from
                errors or interruptions, or to support every future use that has
                not been agreed upon.
              </p>
              <p>
                We are not responsible for failures or losses arising from
                third-party services, use of deliverables contrary to
                instructions, or changes made by the client or other parties
                without approval.
              </p>
              <p>
                Any agreed liability limits or remedies in the project agreement
                apply to the extent permitted by law. Nothing in these terms is
                intended to exclude or limit liability that cannot legally be
                excluded or limited.
              </p>
            </article>

            <article>
              <h2>12. Suspension and Termination</h2>
              <p>
                Either party may request termination of a project according to
                the termination terms in the written agreement. Where no
                detailed terms exist, completed work, outstanding payments, and
                committed expenses will be settled subject to applicable law.
              </p>
              <p>
                Work may be suspended where there is a material breach of agreed
                obligations, after notifying the other party and allowing a
                reasonable opportunity to remedy the breach where appropriate.
              </p>
            </article>

            <article>
              <h2>13. Governing Law and Disputes</h2>
              <p>
                These terms and service agreements are governed by the laws
                applicable in the Arab Republic of Egypt, subject to mandatory
                jurisdiction rules and any valid written agreement between the
                parties.
              </p>
              <p>
                The parties will first attempt to resolve disputes arising from
                the services or interpretation of these terms amicably. If this
                is unsuccessful, the dispute may be referred to the competent
                Egyptian court in accordance with applicable law.
              </p>
            </article>

            <article>
              <h2>14. Changes to These Terms</h2>
              <p>
                We may update these terms from time to time to reflect changes
                to the website, services, or legal requirements. The updated
                version will be published on this page with a revised
                last-updated date.
              </p>
              <p>
                Published changes do not retroactively amend a project-specific
                agreement that has already been accepted, unless both parties
                agree in writing or applicable law requires otherwise.
              </p>
            </article>

            <article>
              <h2>15. Contact Us</h2>
              <p>
                For questions about these terms or our services, you can contact
                us at:
              </p>
              <p>
                Email:{" "}
                <a href="mailto:solvixy.site@gmail.com">
                  solvixy.site@gmail.com
                </a>
              </p>
              <p>Alexandria, Arab Republic of Egypt.</p>
            </article>
          </>
        )}
      </section>
    </>
  );
}

function Section26() {
  return null;
}

function Section29() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/services"}>
        {"Home / Services"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"01"}</span>
        <span className={"mini-line"}></span>
        {"WEB"}
      </div>
      <h1>
        {"Web Development"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "From corporate websites to complete business platforms, we build responsive experiences around your users and objectives."
        }
      </p>
    </motion.section>
  );
}

function Section30() {
  return (
    <section className={"section wrap"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>{"PRACTICAL USE CASES"}</div>
        <h2>{"What we can build together."}</h2>
        <p>
          {"Illustrative examples, not claims of completed client projects."}
        </p>
      </div>
      <motion.div className={"v3-detail-grid"} layout>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"01"}</span>
          <h3>{"Web applications"}</h3>
          <p>
            {
              "Customer portals, booking platforms and business management systems."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"02"}</span>
          <h3>{"Frontend development"}</h3>
          <p>
            {
              "Responsive, accessible interfaces and interactive product experiences."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"03"}</span>
          <h3>{"Wedding invitations"}</h3>
          <p>
            {
              "Personalized digital invitations, event details, countdowns and RSVP experiences."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"04"}</span>
          <h3>{"E-commerce"}</h3>
          <p>
            {
              "Product catalogs, storefronts and streamlined shopping experiences."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"05"}</span>
          <h3>{"Corporate websites"}</h3>
          <p>{"Professional landing pages and company portfolios."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"06"}</span>
          <h3>{"Backend & integrations"}</h3>
          <p>
            {
              "APIs, authentication and business workflow integrations where required."
            }
          </p>
        </motion.article>
      </motion.div>
    </section>
  );
}

function Section31() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/services"}>
        {"Home / Services"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"03"}</span>
        <span className={"mini-line"}></span>
        {"AI"}
      </div>
      <h1>
        {"AI & Intelligent Automation"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Build purposeful AI features and automations that save time and support everyday operations."
        }
      </p>
    </motion.section>
  );
}

function Section32() {
  return (
    <section className={"section wrap"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>{"PRACTICAL USE CASES"}</div>
        <h2>{"What we can build together."}</h2>
        <p>
          {"Illustrative examples, not claims of completed client projects."}
        </p>
      </div>
      <motion.div className={"v3-detail-grid"} layout>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"01"}</span>
          <h3>{"AI assistants"}</h3>
          <p>
            {
              "Knowledge-grounded assistants for support and internal information."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"02"}</span>
          <h3>{"Document processing"}</h3>
          <p>{"Extract and organize information from invoices and forms."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"03"}</span>
          <h3>{"Workflow automation"}</h3>
          <p>
            {"Connect routine approvals, notifications and business tasks."}
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"04"}</span>
          <h3>{"Intelligent chatbots"}</h3>
          <p>
            {"Answer common questions and route complex requests to people."}
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"05"}</span>
          <h3>{"AI-powered search"}</h3>
          <p>{"Find relevant information across business documents."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"06"}</span>
          <h3>{"AI integration"}</h3>
          <p>{"Add suitable model capabilities to existing applications."}</p>
        </motion.article>
      </motion.div>
    </section>
  );
}

function Section33() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/services"}>
        {"Home / Services"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"02"}</span>
        <span className={"mini-line"}></span>
        {"DATA"}
      </div>
      <h1>
        {"Data Analytics & Business Intelligence"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "Understand what is happening in your business with clear, reliable reporting and actionable analysis."
        }
      </p>
    </motion.section>
  );
}

function Section34() {
  return (
    <section className={"section wrap"}>
      <div className={"section-heading"}>
        <div className={"eyebrow"}>{"PRACTICAL USE CASES"}</div>
        <h2>{"What we can build together."}</h2>
        <p>
          {"Illustrative examples, not claims of completed client projects."}
        </p>
      </div>
      <motion.div className={"v3-detail-grid"} layout>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"01"}</span>
          <h3>{"Interactive dashboards"}</h3>
          <p>
            {"Track sales, revenue and performance indicators in one place."}
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"02"}</span>
          <h3>{"Business intelligence"}</h3>
          <p>
            {
              "Executive reports and operational insights for informed decisions."
            }
          </p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"03"}</span>
          <h3>{"Customer analytics"}</h3>
          <p>{"Understand retention, behavior and purchasing patterns."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"04"}</span>
          <h3>{"Data preparation"}</h3>
          <p>{"Clean, combine and transform data from multiple sources."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"05"}</span>
          <h3>{"Sales forecasting"}</h3>
          <p>{"Explore demand trends and potential future scenarios."}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          <span className={"mono"}>{"06"}</span>
          <h3>{"Automated reporting"}</h3>
          <p>{"Repeatable reports that reduce manual spreadsheet work."}</p>
        </motion.article>
      </motion.div>
    </section>
  );
}

type CaseStudyGalleryImage = {
  src: string;
  alt: string;
};

function CaseStudyGallery({
  images,
  renderImages,
}: {
  images: CaseStudyGalleryImage[];
  renderImages?: (openImage: (index: number) => void) => ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length]);

  function closeLightbox() {
    setActiveIndex(null);
  }

  return (
    <>
      {renderImages ? (
        renderImages((index) => setActiveIndex(index))
      ) : (
      <div className={"gallery"}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type={"button"}
            className={"gallery-item"}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image ${index + 1}: ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading={"lazy"} />
          </button>
        ))}
      </div>
      )}

      {activeIndex !== null && (
        <div
          className={"lightbox-backdrop"}
          role={"dialog"}
          aria-modal={"true"}
          aria-label={"Image gallery"}
          onClick={closeLightbox}
        >
          <button
            type={"button"}
            className={"lightbox-close"}
            aria-label={"Close image"}
            onClick={(event) => {
              event.stopPropagation();
              closeLightbox();
            }}
          >
            {"×"}
          </button>

          <button
            type={"button"}
            className={"lightbox-nav lightbox-prev"}
            aria-label={"Previous image"}
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex - 1 + images.length) % images.length);
            }}
          >
            {"‹"}
          </button>

          <img
            className={"lightbox-image"}
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type={"button"}
            className={"lightbox-nav lightbox-next"}
            aria-label={"Next image"}
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % images.length);
            }}
          >
            {"›"}
          </button>

          <span className={"lightbox-counter"}>
            {`${activeIndex + 1} / ${images.length}`}
          </span>
        </div>
      )}
    </>
  );
}
function FluenzyAcademyCaseStudy() {
  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/projects"}>
          {"Home / Projects / Fluenzy Academy"}
        </Link>
        <div className={"eyebrow"}>
                    <span className={"mini-line"}></span>
          {"WEB DEVELOPMENT / CLIENT PROJECT"}
        </div>
        <h1>
          {"Fluenzy Academy"}
          <span className={"lime-dot"}>{"."}</span>
        </h1>
        <p>
          {
            "A digital home for a growing English language academy in Alexandria, designed to present its courses, offers and learning experience."
          }
        </p>
      </motion.section>

      <section className={"section wrap case-study"}>
        <div className={"case-meta"}>
          <span>{"Client: Fluenzy Academy"}</span>
          <span>{"Category: Landing Page"}</span>
          <span>{"Location: Alexandria, Egypt"}</span>
        </div>

        <figure style={{ margin: 0, width: "100%" }}>
          <img
            src={"/projects/fluenzy-academy/hero-laptop.jpeg"}
            alt={"Fluenzy Academy website homepage"}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "16px",
            }}
          />
        </figure>

        <article>
          <span className={"mono"}>{"01"}</span>
          <div>
            <h2>{"Project overview"}</h2>
            <p>
              {
                "Fluenzy Academy is a newly established English language academy in Alexandria. The academy needed a dedicated online presence where prospective students could discover its courses, explore available offers and get in touch with the team."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"02"}</span>
          <div>
            <h2>{"The challenge"}</h2>
            <p>
              {
                "The goal was to create a clear and professional digital experience that communicates the academy's offering, makes course information easy to explore and gives interested students a direct way to enquire."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"03"}</span>
          <div>
            <h2>{"The solution"}</h2>
            <p>
              {
                "We developed a dedicated landing page that brings the academy's key information together in one place, with focused sections for its value proposition, courses, student offers and contact options."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"04"}</span>
          <div>
            <h2>{"Key features"}</h2>
            <ul>
              <li>{"Why Fluenzy: introducing the academy and its value."}</li>
              <li>{"Courses: presenting available learning programs."}</li>
              <li>{"Student Offers: highlighting promotional offers."}</li>
              <li>
                {"Summer Grant: a dedicated section for the seasonal offer."}
              </li>
              <li>{"Testimonials: a section for student feedback."}</li>
              <li>
                {
                  "Contact Form: collecting enquiries from prospective students."
                }
              </li>
              <li>
                {"Google Sheets integration: saving submitted enquiry details."}
              </li>
              <li>
                {
                  "Social links: connecting visitors with the academy's channels."
                }
              </li>
            </ul>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"05"}</span>
          <div>
            <h2>{"Technology & implementation"}</h2>
            <p>
              {
                "The landing page was built using HTML, CSS and JavaScript. The contact form connects with Google Sheets to organize incoming enquiries without requiring a dedicated backend."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"06"}</span>
          <div>
            <h2>{"Visual showcase"}</h2>
            <p>
              {
                "A closer look at the main sections and the experience built for Fluenzy Academy."
              }
            </p>
          </div>
        </article>
        <CaseStudyGallery
          images={[
            {
              src: "/projects/fluenzy-academy/whyfluenzy-laptop.jpeg",
              alt: "Why Fluenzy section",
            },
            {
              src: "/projects/fluenzy-academy/courses-laptop.jpeg",
              alt: "Fluenzy Academy courses section",
            },
            {
              src: "/projects/fluenzy-academy/studentoffer-laptop.jpeg",
              alt: "Fluenzy Academy student offers",
            },
            {
              src: "/projects/fluenzy-academy/contact-laptop.jpeg",
              alt: "Fluenzy Academy contact section",
            },
          ]}
        />
        <article>
          <span className={"mono"}>{"07"}</span>
          <div>
            <h2>{"Project outcome"}</h2>
            <p>
              {
                "The academy now has a dedicated website to introduce its programs, communicate its offers and provide prospective students with a direct enquiry channel. Performance and conversion metrics have not been independently measured."
              }
            </p>
          </div>
        </article>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <a
            href={"https://fluenzy-academy.vercel.app/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"Visit live website ↗"}
          </a>
          <Link to={"/projects"}>{"Back to projects"}</Link>
        </div>
      </section>
    </>
  );
}

function HallaniyatIslandCaseStudy() {
  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/projects"}>
          {"Home / Projects / Hallaniyat Island"}
        </Link>
        <div className={"eyebrow"}>
                    <span className={"mini-line"}></span>
          {"WEB APPLICATION / CLIENT PROJECT"}
        </div>
        <h1>
          {"Hallaniyat Island"}
          <span className={"lime-dot"}>{"."}</span>
        </h1>
        <p>
          {
            "A digital experience and operational platform for a diving company in Oman, bringing activity discovery and registration workflows together."
          }
        </p>
      </motion.section>

      <section className={"section wrap case-study"}>
        <div className={"case-meta"}>
          <span>{"Client: Hallaniyat Island"}</span>
          <span>{"Category: Website & Admin Dashboard"}</span>
          <span>{"Location: Oman"}</span>
        </div>

        <figure style={{ margin: 0, width: "100%" }}>
          <img
            src={"/projects/hallaniyat-island/Hero.jpg"}
            alt={"Hallaniyat Island website homepage"}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "16px",
            }}
          />
        </figure>

        <article>
          <span className={"mono"}>{"01"}</span>
          <div>
            <h2>{"Project overview"}</h2>
            <p>
              {
                "Hallaniyat Island is a diving company in Oman offering sea experiences including diving, snorkeling and yacht activities. The project combines a public-facing website with an administrative dashboard to support activity enquiries and registration management."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"02"}</span>
          <div>
            <h2>{"The challenge"}</h2>
            <p>
              {
                "The business needed a clear way to present its experiences online and a more organized workflow for reviewing registrations and managing activity requests."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"03"}</span>
          <div>
            <h2>{"The solution"}</h2>
            <p>
              {
                "We built a responsive website for visitors and an admin dashboard for the team. The platform connects registration forms and operational records with a database and Google Sheets."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"04"}</span>
          <div>
            <h2>{"Key features"}</h2>
            <ul>
              <li>
                {
                  "Activity presentation for diving, snorkeling and yacht experiences."
                }
              </li>
              <li>{"Online registration forms for visitors."}</li>
              <li>
                {"Admin dashboard for reviewing submitted registrations."}
              </li>
              <li>{"Accept and reject actions for registration requests."}</li>
              <li>{"Printable registration form for operational use."}</li>
              <li>
                {
                  "Database and Google Sheets integration for record management."
                }
              </li>
            </ul>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"05"}</span>
          <div>
            <h2>{"Technology & implementation"}</h2>
            <p>
              {
                "The application uses React on the frontend, Node.js on the backend and Supabase for database services. Google Sheets is also integrated into the registration workflow."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"06"}</span>
          <div>
            <h2>{"Visual showcase"}</h2>
            <p>
              {
                "Selected views from the public website, activity presentation, visitor registration workflow and administrative dashboard."
              }
            </p>
          </div>
        </article>

        <CaseStudyGallery
          images={[
            {
              src: "/projects/hallaniyat-island/Activities.jpg",
              alt: "Hallaniyat Island activities section",
            },
            {
              src: "/projects/hallaniyat-island/adminDashboard.jpg",
              alt: "Hallaniyat Island admin dashboard with personal information redacted",
            },
            {
              src: "/projects/hallaniyat-island/snorkelingform.jpg",
              alt: "Hallaniyat Island snorkeling registration form",
            },
            {
              src: "/projects/hallaniyat-island/snorkellingmedicalQ.jpg",
              alt: "Hallaniyat Island snorkeling medical questionnaire with personal information redacted",
            },
            {
              src: "/projects/hallaniyat-island/footer.jpg",
              alt: "Hallaniyat Island website footer",
            },
          ]}
        />
        <article>
          <span className={"mono"}>{"07"}</span>
          <div>
            <h2>{"Project outcome"}</h2>
            <p>
              {
                "The delivered platform gives the company a public website for its activities and a centralized interface for handling registration requests. No performance or business-impact metrics have been provided."
              }
            </p>
          </div>
        </article>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <a
            href={"https://hallaniyat-island.vercel.app/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"Visit live website ↗"}
          </a>
          <Link to={"/projects"}>{"Back to projects"}</Link>
        </div>
      </section>
    </>
  );
}

const weddingDesktopScreens = [
  {
    src: "/projects/Wedding-Invitation/countdaown_lap.jpeg",
    alt: "Desktop wedding invitation countdown section",
    label: "Countdown",
  },
  {
    src: "/projects/Wedding-Invitation/location_lap.jpeg",
    alt: "Desktop wedding venue and map section",
    label: "Venue",
  },
  {
    src: "/projects/Wedding-Invitation/theday_lap.jpeg",
    alt: "Desktop wedding day event schedule",
    label: "Order of events",
  },
  {
    src: "/projects/Wedding-Invitation/gallery_lap.jpeg",
    alt: "Desktop wedding photo gallery section",
    label: "Photo gallery",
  },
  {
    src: "/projects/Wedding-Invitation/footer_lap.jpeg",
    alt: "Desktop RSVP prompt and wedding invitation footer",
    label: "RSVP and footer",
  },
];

const weddingMobileScreens = [
  {
    src: "/projects/Wedding-Invitation/1.jpeg",
    alt: "Mobile wedding invitation opening screen",
    label: "Invitation",
  },
  {
    src: "/projects/Wedding-Invitation/2.jpeg",
    alt: "Mobile wedding countdown screen",
    label: "Countdown",
  },
  {
    src: "/projects/Wedding-Invitation/3.jpeg",
    alt: "Mobile wedding venue and location screen",
    label: "Venue",
  },
  {
    src: "/projects/Wedding-Invitation/4.jpeg",
    alt: "Mobile wedding event schedule screen",
    label: "Order of events",
  },
  {
    src: "/projects/Wedding-Invitation/5.jpeg",
    alt: "Mobile wedding photo gallery screen",
    label: "Photo gallery",
  },
  {
    src: "/projects/Wedding-Invitation/6.jpeg",
    alt: "Mobile wedding RSVP screen",
    label: "RSVP",
  },
];

const weddingHeroImage = {
  src: "/projects/Wedding-Invitation/home_lap.jpeg",
  alt: "Sarah and James invitation presented on a desktop screen",
};

function WeddingInvitationShowcase() {
  const weddingDesktopGallery = [
    {
      src: "/projects/Wedding-Invitation/home_lap.jpeg",
      alt: "Desktop view of the Sarah and James wedding invitation",
    },
    ...weddingDesktopScreens,
  ];

  return (
    <div className={"wedding-showcase"}>
      <CaseStudyGallery
        images={weddingDesktopGallery}
        renderImages={(openImage) => (
          <>
            <figure className={"wedding-desktop-feature"}>
              <div className={"wedding-screen-frame"}>
                <button type={"button"} className={"wedding-zoom-trigger"} onClick={() => openImage(0)} aria-label={"Open image 1: " + weddingDesktopGallery[0].alt}>
                  <img src={weddingDesktopGallery[0].src} alt={weddingDesktopGallery[0].alt} loading={"lazy"} />
                </button>
              </div>
              <figcaption>
                <span>{"01 / DESKTOP"}</span>
                <span>{"Invitation landing view"}</span>
              </figcaption>
            </figure>

            <div className={"wedding-desktop-grid"} aria-label={"More desktop screens"}>
              {weddingDesktopScreens.map((screen, index) => (
                <figure className={"wedding-desktop-card"} key={screen.src}>
                  <div className={"wedding-screen-frame"}>
                    <button type={"button"} className={"wedding-zoom-trigger"} onClick={() => openImage(index + 1)} aria-label={"Open image " + (index + 2) + ": " + screen.alt}>
                      <img src={screen.src} alt={screen.alt} loading={"lazy"} />
                    </button>
                  </div>
                  <figcaption>
                    <span>{String(index + 2).padStart(2, "0")} / DESKTOP</span>
                    <span>{screen.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      />

      <div className={"wedding-mobile-heading"}>
        <span className={"mono"}>{"MOBILE VIEWS"}</span>
        <p>{"The same invitation, arranged for a narrow screen."}</p>
      </div>
      <CaseStudyGallery images={weddingMobileScreens} renderImages={(openImage) => (
        <div className={"wedding-mobile-grid"} aria-label={"Mobile screen captures"}>
          {weddingMobileScreens.map((screen, index) => (
            <figure className={"wedding-phone-card"} key={screen.src}>
              <div className={"wedding-phone-frame"}>
                <button type={"button"} className={"wedding-zoom-trigger"} onClick={() => openImage(index)} aria-label={"Open image " + (index + 1) + ": " + screen.alt}>
                  <img src={screen.src} alt={screen.alt} loading={"lazy"} />
                </button>
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{screen.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )} />
    </div>
  );
}

function WeddingInvitationCaseStudy() {
  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/projects"}>
          {"Home / Projects / Wedding Invitation"}
        </Link>
        <div className={"eyebrow"}>
          <span className={"mini-line"}></span>
          {"WEDDING WEBSITE / CONCEPT PROJECT"}
        </div>
        <h1>
          {"Wedding Invitation Website"}
          <span className={"lime-dot"}>{"."}</span>
        </h1>
        <p>
          {
            "A digital invitation concept for Sarah and James, bringing their wedding details into one editorial, scrollable experience."
          }
        </p>
      </motion.section>

      <section className={"section wrap case-study wedding-case-study"}>
        <div className={"case-meta"}>
          <span>{"Project type: Concept project"}</span>
          <span>{"Category: Wedding invitation website"}</span>
          <span>{"Format: Responsive single-page site"}</span>
        </div>

        <CaseStudyGallery images={[weddingHeroImage]} renderImages={(openImage) => (
          <figure className={"wedding-case-hero"}>
            <button type={"button"} className={"wedding-zoom-trigger"} onClick={() => openImage(0)} aria-label={"Open image 1: " + weddingHeroImage.alt}>
              <img src={weddingHeroImage.src} alt={weddingHeroImage.alt} fetchPriority={"high"} />
            </button>
          </figure>
        )} />

        <article>
          <span className={"mono"}>{"01"}</span>
          <div>
            <h2>{"Project overview"}</h2>
            <p>
              {
                "The one-page concept introduces Sarah and James, then guides guests through the countdown, venue, event schedule, photo gallery and RSVP prompt."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"02"}</span>
          <div>
            <h2>{"Goals and design direction"}</h2>
            <p>
              {
                "The page uses a warm ivory canvas, deep brown panels and muted gold details. Cormorant Garamond provides the expressive serif typography, balanced by Jost for supporting text and navigation."
              }
            </p>
            <p>
              {
                "Its single-page structure keeps practical details close to the invitation while the anchor navigation offers direct access to the main sections."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"03"}</span>
          <div>
            <h2>{"Features in the implementation"}</h2>
            <ul>
              <li>{"Section navigation for the date, venue, schedule, gallery and RSVP."}</li>
              <li>{"A live countdown display for the wedding date."}</li>
              <li>{"Venue details with an embedded Google Maps view."}</li>
              <li>{"An event timeline and seven-image photo gallery."}</li>
              <li>{"Scroll-reveal transitions and a background music control."}</li>
              <li>
                {
                  "An RSVP button configured to open WhatsApp; its current link contains a placeholder phone number."
                }
              </li>
            </ul>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"04"}</span>
          <div>
            <h2>{"Technology and implementation"}</h2>
            <p>
              {
                "The public repository contains a standalone HTML page with embedded CSS and JavaScript, plus local image and audio assets. Cormorant Garamond and Jost are loaded from Google Fonts; the venue uses a Google Maps embed."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"05"}</span>
          <div>
            <h2>{"Desktop and mobile showcase"}</h2>
            <p>
              {
                "The desktop captures show the wide page composition. Portrait captures below follow the same sections in their mobile layout."
              }
            </p>
          </div>
        </article>

        <WeddingInvitationShowcase />

        <article>
          <span className={"mono"}>{"06"}</span>
          <div>
            <h2>{"Concept details"}</h2>
            <p>
              {
                "The invitation content is illustrative. Its displayed wedding date is September 14, 2026, and the RSVP link currently uses an all-zero WhatsApp number, so the demo should not be used to submit a real RSVP."
              }
            </p>
          </div>
        </article>

        <div className={"wedding-case-links"}>
          <a
            href={"https://sara-james-wedding.vercel.app/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"View live demo ↗"}
          </a>
          <Link to={"/projects"}>{"Back to projects"}</Link>
        </div>
      </section>
      <Section17 />
    </>
  );
}

const employeesDashboardImage = {
  src: "/projects/Employees-dashboard/dashboard.png",
  alt: "Employees Report workforce and HR analytics dashboard",
};

function EmployeesDashboardCaseStudy() {
  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/projects"}>
          {"Home / Projects / Employees Dashboard"}
        </Link>
        <div className={"eyebrow"}>
          <span className={"mini-line"}></span>
          {"DATA ANALYTICS & BI / CONCEPT PROJECT"}
        </div>
        <h1>
          {"Employees Report — Workforce & HR Analytics Dashboard"}
          <span className={"lime-dot"}>{"."}</span>
        </h1>
        <p>
          {
            "A workforce analytics concept for exploring employee distribution, operational centers, departments and hiring trends."
          }
        </p>
      </motion.section>

      <section className={"section wrap case-study dashboard-case-study"}>
        <div className={"case-meta"}>
          <span>{"Project type: Concept project"}</span>
          <span>{"Category: Data Analytics & BI"}</span>
          <span>{"Coverage: Five centers and five territories"}</span>
        </div>

        <CaseStudyGallery
          images={[employeesDashboardImage]}
          renderImages={(openImage) => (
            <figure className={"dashboard-case-hero"}>
              <button
                type={"button"}
                className={"dashboard-image-trigger"}
                onClick={() => openImage(0)}
                aria-label={"Open dashboard image: " + employeesDashboardImage.alt}
              >
                <img
                  src={employeesDashboardImage.src}
                  alt={employeesDashboardImage.alt}
                  fetchPriority={"high"}
                />
              </button>
            </figure>
          )}
        />

        <article>
          <span className={"mono"}>{"01"}</span>
          <div>
            <h2>{"Project overview"}</h2>
            <p>
              {
                "The Employees Report brings workforce indicators into one dashboard view for HR teams, managers and decision-makers. The supplied concept displays 689 employees, $1.4M in monthly salary, 9,441 overtime hours, 523 unpaid leaves and an average job rating of 3.59 out of 5."
              }
            </p>
            <p>
              {
                "Its coverage includes the East, Main, North, South and West centers, alongside Egypt, Lebanon, Saudi Arabia, Syria and the United Arab Emirates."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"02"}</span>
          <div>
            <h2>{"The challenge"}</h2>
            <p>
              {
                "This concept addresses common reporting-design concerns: crowded KPI hierarchy, filters that compete for attention, and workforce differences that can be difficult to compare at a glance. These are design goals for the dashboard, not verified issues from a real client engagement."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"03"}</span>
          <div>
            <h2>{"The solution"}</h2>
            <p>
              {
                "A compact KPI row leads into a coordinated set of employee-by-center, department, regional and gender views, with hiring history alongside them. Center and employee-related filters are grouped in a left-side panel to keep the main charts in view."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"04"}</span>
          <div>
            <h2>{"Key features"}</h2>
            <ul>
              <li>{"Executive workforce KPIs for employees, salary, overtime, leave and job rating."}</li>
              <li>{"Operational-center selection for East, Main, North, South and West."}</li>
              <li>{"Departmental workforce distribution, including Manufacturing (140), Quality Control (89) and Account Management (84)."}</li>
              <li>{"Historical hiring trend from 2016 to 2020, with a visible peak of 248 in 2019."}</li>
              <li>{"Gender and geographic workforce distribution views."}</li>
              <li>{"Department, gender, name and country filter controls."}</li>
            </ul>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"05"}</span>
          <div>
            <h2>{"Technology and implementation"}</h2>
            <p>
              {
                "The supplied material contains a dashboard screenshot but no implementation source or project documentation. The technology stack and data connections cannot be verified from the available asset."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"06"}</span>
          <div>
            <h2>{"Concept outcome"}</h2>
            <p>
              {
                "The concept demonstrates how workforce KPIs, filter controls and department, location and time-based views can be organized on one reporting canvas. The displayed figures are part of the supplied concept image and do not represent verified live company data or measured business results."
              }
            </p>
          </div>
        </article>

        <div className={"dashboard-case-links"}>
          <Link to={"/projects"}>{"Back to projects"}</Link>
        </div>
      </section>
      <Section17 />
    </>
  );
}

const financialDashboardImage = {
  src: "/projects/Fainancial-dashboard/finance_dashboard.png",
  alt: "Financials Dashboard executive revenue and profitability analytics dashboard",
};

function FinancialDashboardCaseStudy() {
  return (
    <>
      <motion.section
        className={"wrap page-intro"}
        id={"home"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Link className={"crumb"} to={"/projects"}>
          {"Home / Projects / Financial Dashboard"}
        </Link>
        <div className={"eyebrow"}>
          <span className={"mini-line"}></span>
          {"DATA ANALYTICS & BI / CONCEPT PROJECT"}
        </div>
        <h1>
          {"Financials Dashboard — Executive Revenue & Profitability Analytics"}
          <span className={"lime-dot"}>{"."}</span>
        </h1>
        <p>
          {
            "An executive-oriented financial analytics concept for exploring sales, profitability, discounts, product performance and customer segments."
          }
        </p>
      </motion.section>

      <section className={"section wrap case-study dashboard-case-study"}>
        <div className={"case-meta"}>
          <span>{"Project type: Concept project"}</span>
          <span>{"Category: Data Analytics & BI"}</span>
          <span>{"Reporting period: FY 2013–2014"}</span>
        </div>

        <CaseStudyGallery
          images={[financialDashboardImage]}
          renderImages={(openImage) => (
            <figure className={"dashboard-case-hero"}>
              <button
                type={"button"}
                className={"dashboard-image-trigger"}
                onClick={() => openImage(0)}
                aria-label={"Open dashboard image: " + financialDashboardImage.alt}
              >
                <img
                  src={financialDashboardImage.src}
                  alt={financialDashboardImage.alt}
                  fetchPriority={"high"}
                />
              </button>
            </figure>
          )}
        />

        <article>
          <span className={"mono"}>{"01"}</span>
          <div>
            <h2>{"Project overview"}</h2>
            <p>
              {
                "The Financials Dashboard brings headline sales, profit, units and discount indicators into an executive reporting view. The supplied screenshot displays $113.5M in sales, $16.2M in profit, 1.1M units sold and $13.3K in average discounts for FY 2013–2014."
              }
            </p>
            <p>
              {
                "Its country controls cover Canada, France, Germany, Mexico and the United States."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"02"}</span>
          <div>
            <h2>{"The challenge"}</h2>
            <p>
              {
                "This concept explores a common financial-reporting design challenge: making sales, profit and discounts easy to distinguish while keeping product, country and customer-segment comparisons readable. These are presentation goals, not verified issues experienced by a real company."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"03"}</span>
          <div>
            <h2>{"The solution"}</h2>
            <p>
              {
                "A dark dashboard canvas groups four headline KPIs above the analytical views. Blue sales marks, green profit marks and amber discount accents separate the measures, while the country controls sit in a dedicated top row."
              }
            </p>
            <p>
              {
                "The lower charts place country sales, annual sales and profit, and product-by-segment comparisons alongside the discount-band and product-ranking views."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"04"}</span>
          <div>
            <h2>{"Key features"}</h2>
            <ul>
              <li>{"Executive KPI overview for sales, profit, units sold and average discounts."}</li>
              <li>{"Country filter controls for Canada, France, Germany, Mexico and the United States."}</li>
              <li>{"Sales and profit trend comparison across FY 2013–2014."}</li>
              <li>{"Discount distribution by None (6.36%), Low (29.71%), Medium (32.19%) and High (31.74%)."}</li>
              <li>{"Product performance ranking and sales-by-segment comparison."}</li>
              <li>{"Country sales comparison across the five displayed markets."}</li>
            </ul>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"05"}</span>
          <div>
            <h2>{"Technology and implementation"}</h2>
            <p>
              {
                "The supplied material contains a dashboard screenshot but no implementation source or project documentation. The dashboard platform, charting tools and data connections cannot be verified from the available asset."
              }
            </p>
          </div>
        </article>
        <article>
          <span className={"mono"}>{"06"}</span>
          <div>
            <h2>{"Concept outcome"}</h2>
            <p>
              {
                "The concept demonstrates a way to scan headline financial indicators and compare country, discount, product and segment views from one canvas. Some plotted product and country amounts do not reconcile with the headline sales KPI, so detailed breakdown values should be treated as illustrative rather than reconciled financial data."
              }
            </p>
          </div>
        </article>

        <div className={"dashboard-case-links"}>
          <Link to={"/projects"}>{"Back to projects"}</Link>
        </div>
      </section>
      <Section17 />
    </>
  );
}

export type RouteMetadata = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
};

export const fallbackRouteMetadata: RouteMetadata = {
  title: "Page not found | SOLVIXY",
  description: "The page you are looking for does not exist. Return to Solvixy to explore the website.",
  ogTitle: "Page not found | SOLVIXY",
  ogDescription: "The page you are looking for does not exist. Return to Solvixy to explore the website.",
};

export const routeMetadata: Record<string, RouteMetadata> = {
  "/": {
    title: "We engineer digital solutions that move businesses forward. | SOLVIXY",
    description: "Explore Solvixy's web development, data analytics and business intelligence, and AI automation services, along with its approach to digital projects.",
    ogTitle: "We engineer digital solutions that move businesses forward. | SOLVIXY",
    ogDescription: "Explore Solvixy's web development, data analytics and business intelligence, and AI automation services, along with its approach to digital projects.",
  },
  "/about": {
    title: "Engineering with purpose. | SOLVIXY",
    description: "Learn about Solvixy's multidisciplinary approach to software engineering, digital product development, and technology built around business needs.",
    ogTitle: "Engineering with purpose. | SOLVIXY",
    ogDescription: "Learn about Solvixy's multidisciplinary approach to software engineering, digital product development, and technology built around business needs.",
  },
  "/services": {
    title: "Build the right solution. | SOLVIXY",
    description: "Explore Solvixy's web development, data analytics and business intelligence, and AI automation services and illustrative project use cases.",
    ogTitle: "Build the right solution. | SOLVIXY",
    ogDescription: "Explore Solvixy's web development, data analytics and business intelligence, and AI automation services and illustrative project use cases.",
  },
  "/projects": {
    title: "Work with a purpose. | SOLVIXY",
    description: "Browse Solvixy portfolio work, including real client projects and independently developed concepts in web development and data analytics.",
    ogTitle: "Work with a purpose. | SOLVIXY",
    ogDescription: "Browse Solvixy portfolio work, including real client projects and independently developed concepts in web development and data analytics.",
  },
  "/contact": {
    title: "Make your next move. | SOLVIXY",
    description: "Contact Solvixy to discuss the challenge, scope, and technology behind a project, or send an enquiry through the contact form.",
    ogTitle: "Make your next move. | SOLVIXY",
    ogDescription: "Contact Solvixy to discuss the challenge, scope, and technology behind a project, or send an enquiry through the contact form.",
  },
  "/privacy": {
    title: "Privacy Policy. | SOLVIXY",
    description: "Read the Solvixy Privacy Policy for information about personal data, how it is used, and privacy-related practices on the website.",
    ogTitle: "Privacy Policy. | SOLVIXY",
    ogDescription: "Read the Solvixy Privacy Policy for information about personal data, how it is used, and privacy-related practices on the website.",
  },
  "/terms": {
    title: "Terms of Service. | SOLVIXY",
    description: "Review the Solvixy Terms of Service covering the terms that apply to using the website and its content.",
    ogTitle: "Terms of Service. | SOLVIXY",
    ogDescription: "Review the Solvixy Terms of Service covering the terms that apply to using the website and its content.",
  },
  "/projects/fluenzy-academy": {
    title: "Fluenzy Academy. | SOLVIXY",
    description: "See the Fluenzy Academy client project: a landing page presenting English courses, student offers, contact options, and an enquiry form connected to Google Sheets.",
    ogTitle: "Fluenzy Academy. | SOLVIXY",
    ogDescription: "See the Fluenzy Academy client project: a landing page presenting English courses, student offers, contact options, and an enquiry form connected to Google Sheets.",
  },
  "/projects/hallaniyat-island": {
    title: "Hallaniyat Island. | SOLVIXY",
    description: "Explore the Hallaniyat Island client project, combining a diving and sea activities website with visitor registration and an administrative dashboard.",
    ogTitle: "Hallaniyat Island. | SOLVIXY",
    ogDescription: "Explore the Hallaniyat Island client project, combining a diving and sea activities website with visitor registration and an administrative dashboard.",
  },
  "/projects/wedding-invitation": {
    title: "Wedding Invitation Website. | SOLVIXY",
    description: "View a wedding invitation website concept with a countdown, venue details, event schedule, photo gallery, and RSVP prompt.",
    ogTitle: "Wedding Invitation Website. | SOLVIXY",
    ogDescription: "View a wedding invitation website concept with a countdown, venue details, event schedule, photo gallery, and RSVP prompt.",
  },
  "/projects/employees-dashboard": {
    title: "Employees Dashboard. | SOLVIXY",
    description: "Explore an Employees Report workforce analytics concept with employee KPIs, center and department views, hiring history, and filters.",
    ogTitle: "Employees Dashboard. | SOLVIXY",
    ogDescription: "Explore an Employees Report workforce analytics concept with employee KPIs, center and department views, hiring history, and filters.",
  },
  "/projects/financial-dashboard": {
    title: "Financial Dashboard. | SOLVIXY",
    description: "View a financial analytics concept presenting sales, profit, units, discounts, country comparisons, product rankings, and customer segments.",
    ogTitle: "Financial Dashboard. | SOLVIXY",
    ogDescription: "View a financial analytics concept presenting sales, profit, units, discounts, country comparisons, product rankings, and customer segments.",
  },
  "/services/web-development": {
    title: "Web Development. | SOLVIXY",
    description: "Explore web development services for responsive websites, web applications, business platforms, e-commerce, and workflow integrations.",
    ogTitle: "Web Development. | SOLVIXY",
    ogDescription: "Explore web development services for responsive websites, web applications, business platforms, e-commerce, and workflow integrations.",
  },
  "/services/ai-automation": {
    title: "AI & Intelligent Automation. | SOLVIXY",
    description: "Explore practical AI and automation use cases including assistants, document processing, workflow automation, search, and application integrations.",
    ogTitle: "AI & Intelligent Automation. | SOLVIXY",
    ogDescription: "Explore practical AI and automation use cases including assistants, document processing, workflow automation, search, and application integrations.",
  },
  "/services/data-analytics": {
    title: "Data Analytics & Business Intelligence. | SOLVIXY",
    description: "Explore data analytics and business intelligence use cases including dashboards, reporting, customer analysis, data preparation, and sales forecasting.",
    ogTitle: "Data Analytics & Business Intelligence. | SOLVIXY",
    ogDescription: "Explore data analytics and business intelligence use cases including dashboards, reporting, customer analysis, data preparation, and sales forecasting.",
  },
};

const canonicalOrigin = "https://solvixy.site";

export function canonicalUrlForRoute(route: string): string {
  const path = route === "/" ? "/" : `/${route.replace(/^\/+|\/+$/g, "")}`;
  return `${canonicalOrigin}${path}`;
}

const socialImage = {
  url: "https://solvixy.site/og/solvixy-social-preview.png",
  width: "1733",
  height: "908",
  alt: "Solvixy social preview showing the SOLVIXY logo, the headline “Turn Your Ideas Into Digital Solutions,” and a laptop displaying analytics and AI graphics.",
};

export function socialMetadataForRoute(route: string) {
  const metadata = routeMetadata[route];
  if (!metadata) {
    return null;
  }

  const canonicalUrl = canonicalUrlForRoute(route);

  return {
    openGraph: [
      { property: "og:title", content: metadata.ogTitle },
      { property: "og:description", content: metadata.ogDescription },
      { property: "og:image", content: socialImage.url },
      { property: "og:image:width", content: socialImage.width },
      { property: "og:image:height", content: socialImage.height },
      { property: "og:image:alt", content: socialImage.alt },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Solvixy" },
    ],
    twitter: [
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: metadata.ogTitle },
      { name: "twitter:description", content: metadata.ogDescription },
      { name: "twitter:image", content: socialImage.url },
      { name: "twitter:image:alt", content: socialImage.alt },
    ],
  };
}

type OrganizationStructuredData = {
  "@type": "Organization";
  "@id": string;
  name: string;
  url: string;
  description: string;
  logo: string;
  email: string;
  knowsAbout: string[];
};

type WebsiteStructuredData = {
  "@type": "WebSite";
  "@id": string;
  url: string;
  name: string;
  publisher: { "@id": string };
  description: string;
};

type ServiceStructuredData = {
  "@type": "Service";
  "@id": string;
  name: string;
  description: string;
  url: string;
  provider: { "@id": string };
};

export type RouteStructuredData =
  | {
      "@context": "https://schema.org";
      "@graph": [OrganizationStructuredData, WebsiteStructuredData];
    }
  | ({
      "@context": "https://schema.org";
    } & ServiceStructuredData);

const organizationStructuredDataId = "https://solvixy.site/#organization";

export function structuredDataForRoute(
  route: string,
): RouteStructuredData | null {
  if (route === "/") {
    const organization: OrganizationStructuredData = {
      "@type": "Organization",
      "@id": organizationStructuredDataId,
      name: "Solvixy",
      url: "https://solvixy.site/",
      description: "Multidisciplinary engineering, built around the needs of your business.",
      logo: "https://solvixy.site/logo-light.png",
      email: "solvixy.site@gmail.com",
      knowsAbout: services.map(({ title }) => title),
    };
    const website: WebsiteStructuredData = {
      "@type": "WebSite",
      "@id": "https://solvixy.site/#website",
      url: "https://solvixy.site/",
      name: "Solvixy",
      publisher: { "@id": organizationStructuredDataId },
      description:
        "Web experiences that engage. Data that informs. AI that makes work simpler. We engineer digital solutions around your business.",
    };

    return {
      "@context": "https://schema.org",
      "@graph": [organization, website],
    };
  }

  const service = services.find(
    ({ slug }) => route === `/services/${slug}`,
  );
  if (!service) {
    return null;
  }

  const url = canonicalUrlForRoute(route);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    description: service.description,
    url,
    provider: { "@id": organizationStructuredDataId },
  };
}

export function serializeStructuredData(data: RouteStructuredData): string {
  const serialized = JSON.stringify(data);
  if (serialized === undefined) {
    throw new Error("Structured data could not be serialized.");
  }
  return serialized.replace(/</g, "\\u003c");
}

export const routes: Record<string, () => ReactNode> = {
  "/": () => {
    const winter = useWinterTheme();
    return (
      <>
        <Section1 />
        {winter && <SnowDrift variant={0} />}
        <Section2 />
        {winter && <SeasonOffers />}
        {winter && <SnowDrift variant={1} flip />}
        <Section3 />
        {winter && <SnowDrift variant={2} />}
        <Section4 />
        {winter && <SnowDrift variant={0} flip />}
        <Section5 />
        {winter && <SnowDrift variant={1} />}
        <Section6 />
        {winter && <SnowDrift variant={2} flip />}
        <Section7 />
        {/* <Section8 /> */}
        {winter && <SnowDrift variant={0} />}
        <Section9 />
        {/* <Section10 /> */}
        {winter && <SnowDrift variant={1} flip />}
        <Section11 />
        {winter && <SnowDrift variant={2} />}
        <Section12 />
      </>
    );
  },
  "/about": () => (
    <>
      <Section13 />
      <Section14 />
      <Section15 />
      <Section7 />
      {/* <Section16 /> */}
      <Section17 />
    </>
  ),
  "/services": () => (
    <>
      <Section18 />
      <Section4 />
      <Section7 />
      <Section19 />
      <Section17 />
    </>
  ),
  "/projects": () => (
    <>
      <Section20 />
      <Section21 />
      <Section17 />
    </>
  ),
  "/contact": () => (
    <>
      <Section22 />
      <Section17 />
      <Section19 />
    </>
  ),
  "/privacy": () => (
    <>
      <Section23 />
      <Section24 />
    </>
  ),
  "/terms": () => (
    <>
      <Section25 />
      <Section26 />
    </>
  ),
  "/projects/fluenzy-academy": () => (
    <>
      <FluenzyAcademyCaseStudy />
      <Section17 />
    </>
  ),
  "/projects/hallaniyat-island": () => (
    <>
      <HallaniyatIslandCaseStudy />
      <Section17 />
    </>
  ),
  "/projects/wedding-invitation": () => <WeddingInvitationCaseStudy />,
  "/projects/employees-dashboard": () => <EmployeesDashboardCaseStudy />,
  "/projects/financial-dashboard": () => <FinancialDashboardCaseStudy />,
  "/services/web-development": () => (
    <>
      <Section29 />
      <Section30 />
      <Section7 />
      <Section17 />
    </>
  ),
  "/services/ai-automation": () => (
    <>
      <Section31 />
      <Section32 />
      <Section7 />
      <Section17 />
    </>
  ),
  "/services/data-analytics": () => (
    <>
      <Section33 />
      <Section34 />
      <Section7 />
      <Section17 />
    </>
  ),
};
