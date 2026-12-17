"use client";

import React, { useState } from "react";
import {
  BOARD_GOVERNANCE,
  GLOBAL_PLATFORMS,
  LEADERSHIP_RECORD,
  PRESS_AND_OPEDS,
  VERBATIM_STATEMENTS,
} from "@/data/monograph";

export function AylaMonograph() {
  const [openId, setOpenId] = useState<string>("acca-president");
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  const activeStatement = VERBATIM_STATEMENTS[quoteIdx] ?? VERBATIM_STATEMENTS[0];

  return (
    <div className="min-h-screen bg-[#fafbfb] text-[#111917]">
      {/* MINERAL WHITE NAVIGATION — BOARDROOM CLARITY */}
      <header className="sticky top-0 z-30 border-b border-[#e5eae8] bg-[#fafbfb]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1260px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[15px] font-medium tracking-[-0.015em] text-[#111917] transition-opacity hover:opacity-65"
          >
            Ayla Majid
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
            {[
              { label: "Profile", href: "#profile" },
              { label: "Governance", href: "#governance" },
              { label: "Mandates", href: "#mandates" },
              { label: "Publications", href: "#publications" },
              { label: "Office", href: "#office" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-normal text-[#52605b] transition-colors hover:text-[#0a3d2e]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* COVER SPREAD — INSTITUTIONAL AUTHORITY & QUIET EMERALD */}
        <section className="mx-auto max-w-[1260px] px-6 pb-20 pt-14 sm:px-10 lg:px-14 lg:pb-24 lg:pt-18">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[580px] lg:py-4">
              <div>
                <p className="text-[13px] font-normal text-[#52605b]">
                  London · Abu Dhabi · Islamabad
                </p>

                <h1 className="mt-7 font-boardroom text-[56px] font-normal leading-[1.03] tracking-[-0.02em] text-[#111917] sm:text-[72px] lg:text-[82px]">
                  Ayla
                  <br />
                  Majid
                </h1>

                <p className="mt-9 max-w-[475px] text-[17px] font-light leading-[1.72] text-[#37433f]">
                  Founder and Chief Executive of Planetive, Global President of
                  ACCA, and corporate board director. Working with boards and
                  institutions at the convergence of climate, technology, and
                  deployable sustainable finance.
                </p>
              </div>

              <div className="mt-14 border-t border-[#dde4e1] pt-7 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[13px] text-[#111917]">
                  <a
                    href="#profile"
                    className="inline-flex items-center gap-2 border-b border-[#0a3d2e] pb-1 text-[#0a3d2e] transition-opacity hover:opacity-70"
                  >
                    <span>Read profile</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#publications"
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#52605b] transition-colors hover:border-[#0a3d2e] hover:text-[#0a3d2e]"
                  >
                    <span>Op-eds &amp; interviews</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://www.planetive.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-[#52605b] transition-colors hover:border-[#0a3d2e] hover:text-[#0a3d2e]"
                  >
                    <span>Planetive</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="overflow-hidden bg-[#edf1ef]">
                <img
                  src="/images/ivory-console.jpg"
                  alt="Overcast London daylight falling across a pale grey limestone console holding a folded ivory tailored jacket, a deep emerald clothbound dossier, and an unglazed white porcelain vessel"
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[12px] text-[#64726d]">
                <span>Governance, climate intelligence &amp; capital</span>
                <span>Monograph I</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* GLOBAL FORUMS & PUBLICATIONS BAND */}
        <section
          aria-label="Global forums and publications"
          className="border-y border-[#e3e9e6] bg-[#f2f5f4]"
        >
          <div className="mx-auto flex max-w-[1260px] flex-col gap-5 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <span className="shrink-0 text-[12px] text-[#5e6d68]">
              Forums &amp; publications
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {GLOBAL_PLATFORMS.map((name) => (
                <span
                  key={name}
                  className="font-boardroom text-[18px] font-normal text-[#1e2d28]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* EXECUTIVE PROFILE ESSAY */}
        <section
          id="profile"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-boardroom text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111917] sm:text-[46px]">
                  Leadership
                  <br />
                  With Purpose
                </h2>
                <p className="mt-5 max-w-[260px] text-[14px] font-light leading-[1.72] text-[#586661]">
                  Two decades across corporate governance, transaction advisory,
                  decarbonisation strategy, and historic global leadership at
                  ACCA.
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              <p className="font-boardroom text-[23px] font-normal leading-[1.54] tracking-[-0.01em] text-[#111917] sm:text-[25px]">
                At a turning point where climate risk and capital allocation have
                become inseparable, Ayla Majid brings a boardroom lens—turning
                regulatory disclosure and energy transition pledges into
                investable, strategy-to-execution models.
              </p>

              <div className="space-y-6 text-[16px] font-light leading-[1.82] text-[#35413d]">
                <p>
                  Holding an MBA with distinction from the Lahore University of
                  Management Sciences (LUMS), an LLB from the University of
                  London, and Fellowship of ACCA (FCCA), she built her career at
                  the intersection of institutional finance, infrastructure, and
                  corporate governance—serving on boards spanning energy,
                  industrial technology, healthcare, and financial services.
                </p>

                <p>
                  In November 2024, she made history upon her election as{" "}
                  <strong className="font-medium text-[#111917]">
                    Global President and Board Chair of ACCA
                  </strong>
                  —becoming the first South Asian and Muslim woman to lead the
                  global body of more than 250,000 professional accountants. Her
                  presidency focused on strengthening trust across policymakers,
                  investors, and industry while holding the door open for women
                  entering senior decision-making tables.
                </p>

                <p>
                  As Founder and Chief Executive of{" "}
                  <strong className="font-medium text-[#111917]">
                    Planetive
                  </strong>{" "}
                  (operating across the Middle East and Pakistan), she partners
                  directly with corporate boards and leadership teams to design
                  decarbonisation, methane abatement, and resilience roadmaps
                  aligned with investor expectations and long-term value
                  creation.
                </p>

                <p>
                  Named a{" "}
                  <strong className="font-medium text-[#111917]">
                    World Economic Forum Young Global Leader
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#111917]">
                    Eisenhower Global Fellow
                  </strong>
                  , she has contributed more than twenty-five policy pieces to
                  the WEF Agenda alongside op-eds in <em>Dawn</em> advocating for
                  green bonds, ESG-aligned capital, and climate-smart growth
                  across emerging economies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL DIPTYCH — GOVERNANCE & ENERGY TRANSITION */}
        <section className="bg-[#f1f4f3] py-20 lg:py-28">
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <figure>
                <div className="overflow-hidden bg-[#e3e8e6]">
                  <img
                    src="/images/institutional-atrium.jpg"
                    alt="Monochrome study of an institutional limestone atrium with tall vertical stone columns and pale northern light"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#d8e0dd] pt-3.5 text-[12.5px] leading-relaxed text-[#52605b]">
                  <span className="font-medium text-[#111917]">
                    Plate I — Institutional Stewardship
                  </span>
                  <span>
                    Global accountancy governance, board oversight, and
                    stakeholder alignment across London, the GCC, and Pakistan.
                  </span>
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden bg-[#e3e8e6]">
                  <img
                    src="/images/solar-louvers.jpg"
                    alt="Monochrome architectural study of modern solar louvers casting crisp parallel light stripes across concrete"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#d8e0dd] pt-3.5 text-[12.5px] leading-relaxed text-[#52605b]">
                  <span className="font-medium text-[#111917]">
                    Plate II — Energy Transition Geometry
                  </span>
                  <span>
                    Planetive’s strategy-to-execution mandate: converting
                    decarbonisation commitments into measurable resilience.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* BOARD GOVERNANCE & DIRECTORSHIPS */}
        <section
          id="governance"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-boardroom text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111917] sm:text-[46px]">
                Board
                <br />
                Governance
              </h2>
              <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#586661]">
                Selected corporate, financial, and public-sector board
                directorships shaping energy, healthcare, and institutional
                trust.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {BOARD_GOVERNANCE.map((seat) => (
                  <div
                    key={seat.entity}
                    className="border-t border-[#dde4e1] py-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-boardroom text-[21px] font-normal text-[#111917]">
                        {seat.entity}
                      </span>
                      <span className="text-[12px] text-[#64726d]">
                        {seat.sector}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-light text-[#4b5853]">
                      {seat.capacity}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DEEP PLANETIVE EMERALD QUOTE PLATE — VERBATIM VOICE */}
        <section className="bg-[#0a3d2e] py-28 text-[#f4f7f6] lg:py-36">
          <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <span className="text-[13px] font-light text-[#a9c5bc]">
                In Her Own Words — {activeStatement.pillar}
              </span>

              <div
                className="flex items-center gap-6"
                role="tablist"
                aria-label="Selected statements"
              >
                {VERBATIM_STATEMENTS.map((item, idx) => {
                  const selected = idx === quoteIdx;
                  return (
                    <button
                      key={item.numeral}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setQuoteIdx(idx)}
                      className={`pb-1 font-boardroom text-[19px] transition-colors ${
                        selected
                          ? "border-b border-white text-white"
                          : "border-b border-transparent text-[#7ba195] hover:text-[#dceae5]"
                      }`}
                    >
                      {item.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="mt-12 lg:mt-16">
              <p className="font-boardroom text-[30px] font-normal leading-[1.3] tracking-[-0.01em] text-white sm:text-[40px] lg:text-[46px]">
                “{activeStatement.quote}”
              </p>
              <footer className="mt-10 text-[14px] font-light text-[#a9c5bc]">
                — Ayla Majid · {activeStatement.citation}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* EXECUTIVE MANDATES LEDGER */}
        <section
          id="mandates"
          className="mx-auto max-w-[1260px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <h2 className="font-boardroom text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111917] sm:text-[46px]">
              Mandates &amp; Record
            </h2>
            <p className="text-[13px] text-[#64726d]">
              Select any entry for executive background
            </p>
          </div>

          <div className="divide-y divide-[#dde4e1] border-y border-[#dde4e1]">
            {LEADERSHIP_RECORD.map((entry) => {
              const isOpen = openId === entry.id;
              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : entry.id)}
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors hover:bg-[#f2f5f4]"
                  >
                    <span className="col-span-4 text-[13px] text-[#64726d] sm:col-span-3 lg:col-span-2">
                      {entry.period}
                    </span>

                    <span className="col-span-7 font-boardroom text-[23px] font-normal leading-tight text-[#111917] sm:col-span-5 lg:col-span-4 sm:text-[26px]">
                      {entry.institution}
                    </span>

                    <span className="col-span-10 col-start-1 text-[14px] text-[#3d4a46] sm:col-span-3 sm:col-start-auto lg:col-span-3">
                      {entry.role}
                    </span>

                    <span className="hidden whitespace-nowrap text-right text-[13px] text-[#64726d] lg:col-span-2 lg:block">
                      {entry.city.split(" · ")[0]}
                    </span>

                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[18px] font-light text-[#64726d] transition-colors group-hover:text-[#0a3d2e] sm:row-start-auto"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-12 pb-7 pt-1">
                      <div className="col-span-12 sm:col-span-9 sm:col-start-4 lg:col-span-8 lg:col-start-3">
                        <p className="max-w-2xl text-[15px] font-light leading-[1.78] text-[#3d4a46]">
                          {entry.detail}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SELECTED OP-EDS, INTERVIEWS & PUBLICATIONS */}
        <section
          id="publications"
          className="border-t border-[#e3e9e6] bg-white py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-boardroom text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-[#111917] sm:text-[46px]">
                  Publications
                  <br />
                  &amp; Press
                </h2>
                <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.72] text-[#586661]">
                  Authored op-eds on sustainable finance, ACCA presidential
                  interviews, and World Economic Forum essays.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#dde4e1] border-t border-[#dde4e1]">
                  {PRESS_AND_OPEDS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#f6f8f7]"
                    >
                      <span className="col-span-2 text-[13px] text-[#64726d] sm:col-span-1">
                        {item.year}
                      </span>
                      <span className="col-span-9 text-[13.5px] font-medium text-[#111917] sm:col-span-3">
                        {item.outlet}
                      </span>
                      <span className="col-span-11 col-start-1 text-[15px] font-light text-[#3d4a46] transition-colors group-hover:text-[#0a3d2e] sm:col-span-7 sm:col-start-auto">
                        {item.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="col-span-1 col-start-12 row-start-1 text-right text-[14px] text-[#64726d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0a3d2e] sm:row-start-auto"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* EXECUTIVE OFFICE & COLOPHON */}
      <footer
        id="office"
        className="border-t border-[#dde4e1] bg-[#f2f5f4] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-boardroom text-[36px] font-normal leading-[1.08] text-[#111917] sm:text-[42px]">
                Executive Office
              </h2>
              <p className="mt-4 max-w-sm text-[15px] font-light leading-[1.72] text-[#4e5c57]">
                For board mandates, energy transition advisory, or global
                keynote engagements via Planetive.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="divide-y divide-[#d8e0dd] border-t border-[#d8e0dd]">
                {[
                  {
                    label: "Planetive",
                    detail: "planetive.org · info@planetive.org",
                    href: "https://www.planetive.org/",
                  },
                  {
                    label: "World Economic Forum",
                    detail: "weforum.org/people/ayla-majid",
                    href: "https://www.weforum.org/people/ayla-majid/",
                  },
                  {
                    label: "Advisory Consultation",
                    detail: "planetive.org/contact",
                    href: "https://www.planetive.org/contact",
                  },
                  {
                    label: "LinkedIn",
                    detail: "linkedin.com/in/aylamajid",
                    href: "https://www.linkedin.com/in/aylamajid",
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 text-[14px] transition-colors hover:text-[#0a3d2e]"
                  >
                    <span className="font-medium text-[#111917]">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-2 text-[13px] font-light text-[#586661] group-hover:text-[#0a3d2e]">
                      <span>{link.detail}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#d8e0dd] pt-8 text-[12px] text-[#64726d] sm:flex-row sm:items-center">
            <span>Ayla Majid</span>
            <span>London · Abu Dhabi · Islamabad</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
