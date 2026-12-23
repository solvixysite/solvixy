import { motion } from "framer-motion";
import { StudioHero } from "./StudioHero";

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
  return (
    <footer className={"footer"}>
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

function ProjectCards() {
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
        {"Home / ABOUT US"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"SVX"}</span>
        <span className={"mini-line"}></span>
        {"ABOUT US"}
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
              <strong>{"—"}</strong>
              <span>{"Completed projects"}</span>
              <small>{"Count pending"}</small>
            </div>
            <div className={"metric"}>
              <strong>{"—"}</strong>
              <span>{"Clients"}</span>
              <small>{"Count pending"}</small>
            </div>
            <div className={"metric"}>
              <strong>{"—"}</strong>
              <span>{"Technical disciplines"}</span>
              <small>{"Count pending"}</small>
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
        <span className={"index"}>{"SVX"}</span>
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
        {/* <span className={"index"}>{"SVX"}</span>
        <span className={"mini-line"}></span> */}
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
            <h3>{"Real projects. Real business needs."}</h3>
            <p>
              {
                "Explore digital solutions developed for real businesses, from initial requirements to implemented products."
              }
            </p>
          </div>
          <span className={"mono dark-muted"}>{"REAL CLIENT WORK"}</span>
        </div>
        <ProjectCards />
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
        <span className={"index"}>{"SVX"}</span>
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
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / LEGAL"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"SVX"}</span>
        <span className={"mini-line"}></span>
        {"LEGAL"}
      </div>
      <h1>
        {"Privacy Policy"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {"Draft page — official company legal text and approval are pending."}
      </p>
    </motion.section>
  );
}

function Section24() {
  return (
    <section className={"wrap section legal"}>
      <h2>{"Publication pending"}</h2>
      <p>
        {
          "Before launch, confirm the company identity, contact data handling, retention, processors, user rights, cookies and relevant jurisdiction. The preview does not transmit contact submissions."
        }
      </p>
      <Link className={"text-link"} to={"/contact"}>
        {"Contact SOLVIXY "}
        <svg
          aria-hidden={"true"}
          fill={"none"}
          height={"24"}
          stroke={"currentColor"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          strokeWidth={"1.6"}
          viewBox={"0 0 24 24"}
          width={"24"}
        >
          <path d={"M6 18 18 6"}></path>
          <path d={"M7 6h11v11"}></path>
        </svg>
      </Link>
    </section>
  );
}

function Section25() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / LEGAL"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"SVX"}</span>
        <span className={"mini-line"}></span>
        {"LEGAL"}
      </div>
      <h1>
        {"Terms of Service"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {"Draft page — official company legal text and approval are pending."}
      </p>
    </motion.section>
  );
}

function Section26() {
  return (
    <section className={"wrap section legal"}>
      <h2>{"Publication pending"}</h2>
      <p>
        {
          "Before launch, confirm the legal entity, applicable jurisdiction, website terms, intellectual property and service engagement conditions. This placeholder is not an approved agreement."
        }
      </p>
      <Link className={"text-link"} to={"/contact"}>
        {"Contact SOLVIXY "}
        <svg
          aria-hidden={"true"}
          fill={"none"}
          height={"24"}
          stroke={"currentColor"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          strokeWidth={"1.6"}
          viewBox={"0 0 24 24"}
          width={"24"}
        >
          <path d={"M6 18 18 6"}></path>
          <path d={"M7 6h11v11"}></path>
        </svg>
      </Link>
    </section>
  );
}

function Section27() {
  return (
    <motion.section
      className={"wrap page-intro"}
      id={"home"}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <Link className={"crumb"} to={"/"}>
        {"Home / CASE STUDY TEMPLATE"}
      </Link>
      <div className={"eyebrow"}>
        <span className={"index"}>{"SVX"}</span>
        <span className={"mini-line"}></span>
        {"CASE STUDY TEMPLATE"}
      </div>
      <h1>
        {"How a case study is structured"}
        <span className={"lime-dot"}>{"."}</span>
      </h1>
      <p>
        {
          "This is an editorial template, not a claim about a completed client project."
        }
      </p>
    </motion.section>
  );
}

function Section28() {
  return (
    <section className={"section wrap case-study"}>
      <div className={"case-meta"}>
        <span>{"Client: Not supplied"}</span>
        <span>{"Category: Pending"}</span>
      </div>
      <article>
        <span className={"mono"}>{"01"}</span>
        <div>
          <h2>{"Project overview"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"02"}</span>
        <div>
          <h2>{"Problem"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"03"}</span>
        <div>
          <h2>{"Analysis & requirements"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"04"}</span>
        <div>
          <h2>{"Solution & approach"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"05"}</span>
        <div>
          <h2>{"Development"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"06"}</span>
        <div>
          <h2>{"Main features"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"07"}</span>
        <div>
          <h2>{"Technology stack"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"08"}</span>
        <div>
          <h2>{"Screenshots & gallery"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
      <article>
        <span className={"mono"}>{"09"}</span>
        <div>
          <h2>{"Result & measurable impact"}</h2>
          <p>{"Awaiting approved project information."}</p>
        </div>
      </article>
    </section>
  );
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

function CaseStudyGallery({ images }: { images: CaseStudyGalleryImage[] }) {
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
          <span className={"index"}>{"SVX"}</span>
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
          <span className={"index"}>{"SVX"}</span>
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

export const routeTitles: Record<string, string> = {
  "/": "We engineer digital solutions that move businesses forward.",
  "/about": "Engineering with purpose .",
  "/services": "Build the right solution .",
  "/projects": "Work with a purpose .",
  "/contact": "Make your next move .",
  "/privacy": "Privacy Policy .",
  "/terms": "Terms of Service .",
  "/projects/case-study-template": "How a case study is structured .",
  "/projects/fluenzy-academy": "Fluenzy Academy .",
  "/projects/hallaniyat-island": "Hallaniyat Island .",
  "/services/web-development": "Web Development .",
  "/services/ai-automation": "AI & Intelligent Automation .",
  "/services/data-analytics": "Data Analytics & Business Intelligence .",
};

export const routes: Record<string, () => ReactNode> = {
  "/": () => (
    <>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
      <Section12 />
    </>
  ),
  "/about": () => (
    <>
      <Section13 />
      <Section14 />
      <Section15 />
      <Section7 />
      <Section16 />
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
  "/projects/case-study-template": () => (
    <>
      <Section27 />
      <Section28 />
      <Section17 />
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
