import { DocumentLayout } from "#/components/DocumentLayout";
import { ProjectGallery } from "#/components/ProjectGallery";
import { createSeoHead } from "#/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { LazyMotion, MotionConfig, type Variants } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const natauangImages = Array.from(
  { length: 6 },
  (_, index) => `/images/projects/natauang/${index + 1}@natauang.png`,
);
const jossImages = Array.from(
  { length: 5 },
  (_, index) => `/images/projects/joss/${index + 1}@joss.png`,
);
const natatokoImages = Array.from(
  { length: 7 },
  (_, index) => `/images/projects/${index + 1}@natatoko.png`,
);

type WorkCase = {
  label: string;
  period: string;
  title: string;
  problem: string;
  built: string;
  result: string;
};

const workCases: WorkCase[] = [
  {
    label: "ticketing · architecture · react",
    period: "2026",
    title: "Building our own ticketing system",
    problem:
      "Support and internal ops teams needed one shared ticketing platform without recurring Zendesk seat costs.",
    built:
      "Shaped the self-hosted ticketing system architecture, built a customized agent and admin experience in React, and kept customizations structured for smooth upgrades.",
    result:
      "Targeting 80-90% cost reduction from Zendesk. Load-tested for 650 concurrent agents under high incoming ticket traffic, backed by automated checks so changes ship reliably.",
  },
  {
    label: "qa platform · jira integration · observability",
    period: "2026",
    title: "Replacing Xray with our own test platform",
    problem:
      "We needed to move off Xray for cost efficiency, stronger data governance, and custom workflows that fit how QA teams already author and review test cases inside Jira.",
    built:
      "Reworked our self-hosted test management interface, built a custom Jira app for fast authoring and bulk review, added API support to link automated test suites, and added test case observability across products.",
    result:
      "Enabled product teams to migrate off Xray cleanly, lowering costs, keeping test data under our own governance, and giving teams clear visibility of test coverage so products stay maintainable and testable.",
  },
  {
    label: "internal platform · workflow automation",
    period: "2025 to 2026",
    title: "Replacing repetitive monthly compliance work",
    problem:
      "Monthly compliance reporting often blocked a full workday per person (3 to 5 hours of repetitive manual effort).",
    built:
      "Built an internal platform for employees, PMO, and talent teams, then added clean API access so engineers can submit updates straight from their own tools and AI assistants.",
    result:
      "Gave teams back a day every month and let engineers automate reporting from their existing workflow.",
  },
  {
    label: "platform · ci · kubernetes · reliability",
    period: "ongoing",
    title: "Shared services, CI speed, and cloud efficiency",
    problem:
      "Platform friction slows down every product squad: slow CI feedback, unclear ownership, production auth edge cases, and oversized cluster resources.",
    built:
      "Improved service ownership visibility in Backstage, improved CI speed across engineering repos as a platform effort, resolved production caching and auth issues, and audited Kubernetes resource usage.",
    result: "Faster engineering feedback loops, clearer service ownership, and practical Kubernetes cost savings.",
  },
  {
    label: "documentation · migration",
    period: "2024 to 2026",
    title: "Moving company documentation off Confluence",
    problem: "Confluence costs grew with headcount while years of documentation needed to stay intact.",
    built:
      "Led the migration to our own self-hosted documentation platform preserving years of hierarchy, then improved export, API reliability, and navigation as the workspace scaled.",
    result: "Lowered recurring documentation software costs while keeping internal docs fast and usable.",
  },
];

const loadMotionFeatures = () => import("#/lib/motion-features").then((module) => module.default);
const viewport = { amount: 0.18, margin: "0px 0px -10%", once: true } as const;

const revealItem = {
  hidden: { opacity: 0, transform: "translateY(14px)" },
  visible: {
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.46, ease: [0.23, 1, 0.32, 1] },
  },
} satisfies Variants;

const revealFromLeft = {
  hidden: { opacity: 0, transform: "translateX(-12px)" },
  visible: {
    opacity: 1,
    transform: "translateX(0px)",
    transition: { duration: 0.46, ease: [0.23, 1, 0.32, 1] },
  },
} satisfies Variants;

const revealFade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.36, ease: [0.23, 1, 0.32, 1] },
  },
} satisfies Variants;

const revealHeading = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    opacity: 0,
    transform: "translateY(12px)",
  },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transform: "translateY(0px)",
    transition: { duration: 0.58, ease: [0.23, 1, 0.32, 1] },
  },
} satisfies Variants;

const staggerContent = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.04, staggerChildren: 0.06 },
  },
} satisfies Variants;

function AnimatedSectionHeading({ children, id }: { children: ReactNode; id: string }) {
  return (
    <m.div
      className="section-heading-motion"
      initial="hidden"
      variants={staggerContent}
      viewport={viewport}
      whileInView="visible"
    >
      <m.h2 id={id} variants={revealHeading}>
        {children}
      </m.h2>
    </m.div>
  );
}

export const Route = createFileRoute("/")({
  head: () =>
    createSeoHead({
      title: "Helmi Satria, Product & Platform Engineer",
      description:
        "Product & Platform Engineer turning messy org workflows into reliable software. Self-hosted platforms, CI speed, cloud cost, and AI workflows.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <DocumentLayout filePath="~/helmi-satria/README.md" footerText="Last updated December 2026.">
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          <article className="page-content home-page">
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">
            <span aria-hidden="true">#</span> helmi satria
          </h1>
          <p className="lead">
            Product &amp; Platform Engineer turning messy org workflows into reliable software.
          </p>
          <p>
            8 years building web products and internal platforms, with a strong frontend foundation and full
            ownership across backend, architecture, and operations. I care about clear tradeoffs, maintainable
            systems, and tools people actually keep using.
          </p>
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            Open to engineering roles, platform &amp; AI workflow consulting, and teaching.
          </p>
          <dl className="scope-grid">
            <div>
              <dt>saas replacements</dt>
              <dd>Replacing Zendesk, Xray, and Confluence with self-hosted platforms</dd>
            </div>
            <div>
              <dt>internal platforms</dt>
              <dd>Org-wide frontend standard, compliance platform, Jira app, Backstage, design system, auth SDK</dd>
            </div>
            <div>
              <dt>efficiency &amp; reliability</dt>
              <dd>Platform-wide CI speed, Kubernetes cost cleanup, production auth fixes</dd>
            </div>
          </dl>
        </section>

        <hr />

        <section id="work" aria-labelledby="work-heading">
          <h2 className="work-heading" id="work-heading">
            <span aria-hidden="true">##</span> selected work
          </h2>

          {workCases.map((workCase) => (
            <m.div
              className="entry"
              initial="hidden"
              key={workCase.title}
              variants={staggerContent}
              viewport={viewport}
              whileInView="visible"
            >
              <m.div className="entry-top" variants={revealItem}>
                <p className="entry-label">{workCase.label}</p>
                <span className="entry-period">{workCase.period}</span>
              </m.div>
              <m.h3 variants={revealItem}>
                <span aria-hidden="true">###</span> {workCase.title}
              </m.h3>
              <m.dl className="entry-ledger" variants={revealItem}>
                <div>
                  <dt>problem</dt>
                  <dd>{workCase.problem}</dd>
                </div>
                <div>
                  <dt>built</dt>
                  <dd>{workCase.built}</dd>
                </div>
                <div>
                  <dt>result</dt>
                  <dd>{workCase.result}</dd>
                </div>
              </m.dl>
            </m.div>
          ))}
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <AnimatedSectionHeading id="projects-heading">
            <span aria-hidden="true">##</span> products I've built
          </AnimatedSectionHeading>

          <m.article
            className="project"
            initial="hidden"
            variants={staggerContent}
            viewport={viewport}
            whileInView="visible"
          >
            <m.div className="project-heading" variants={revealItem}>
              <div>
                <p className="entry-label">personal product · live</p>
                <h3>JOSS</h3>
              </div>
              <a href="https://joss.nata.app">joss.nata.app ↗</a>
            </m.div>
            <m.p variants={revealItem}>
              Browser party games for friends in the same room. Put the host screen on a TV or laptop and join
              with a room code so every phone becomes a controller. Built on Cloudflare Workers and WebSockets,
              with kart racing, pass the bomb, and co-op modes.
            </m.p>
            <m.div className="project-gallery-motion" variants={revealFade}>
              <ProjectGallery project="JOSS" images={jossImages} imageWidth={1600} imageHeight={1000} />
            </m.div>
          </m.article>

          <m.article
            className="project"
            initial="hidden"
            variants={staggerContent}
            viewport={viewport}
            whileInView="visible"
          >
            <m.div className="project-heading" variants={revealItem}>
              <div>
                <p className="entry-label">personal product · live</p>
                <h3>Natauang</h3>
              </div>
              <a href="https://web.natauang.com">web.natauang.com ↗</a>
            </m.div>
            <m.p variants={revealItem}>
              Quick expense tracking in the browser. Works offline and syncs across devices so logging takes a few
              seconds instead of a spreadsheet session.
            </m.p>
            <m.div className="project-gallery-motion" variants={revealFade}>
              <ProjectGallery
                project="Natauang"
                images={natauangImages}
                imageWidth={612}
                imageHeight={726}
              />
            </m.div>
          </m.article>

          <m.article
            className="project"
            initial="hidden"
            variants={staggerContent}
            viewport={viewport}
            whileInView="visible"
          >
            <m.div className="project-heading" variants={revealItem}>
              <div>
                <p className="entry-label">personal product · archived</p>
                <h3>Natatoko</h3>
              </div>
              <span className="project-status">archived · screenshots</span>
            </m.div>
            <m.p variants={revealItem}>
              Online store builder for small merchants to customize a storefront, manage catalog and orders, and
              read simple sales reports without writing code.
            </m.p>
            <m.div className="project-gallery-motion" variants={revealFade}>
              <ProjectGallery
                project="Natatoko"
                images={natatokoImages}
                imageWidth={1452}
                imageHeight={1452}
              />
            </m.div>
          </m.article>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <AnimatedSectionHeading id="experience-heading">
            <span aria-hidden="true">##</span> experience
          </AnimatedSectionHeading>

          <m.div
            className="job"
            initial="hidden"
            variants={staggerContent}
            viewport={viewport}
            whileInView="visible"
          >
            <m.p className="job-date" variants={revealFromLeft}>
              2022 to now
            </m.p>
            <m.div variants={staggerContent}>
              <m.h3 variants={revealItem}>INA Digital Edu</m.h3>
              <m.p className="job-title" variants={revealItem}>
                Tech Lead · Platform Team
              </m.p>
              <m.p variants={revealItem}>
                Leading the platform team while staying hands-on as a primary contributor to the codebase. My work
                spans setting the frontend standard for the whole org, our self-hosted ticketing system, test management and test case observability platform with Jira integration, documentation portal,
                internal compliance tool, Backstage service catalog, identity and auth SDK, design system, and
                org-wide CI and Kubernetes efficiency.
              </m.p>
              <m.p className="note" variants={revealItem}>
                Performance rating: High Performer
              </m.p>
            </m.div>
          </m.div>

          <m.div
            className="job"
            initial="hidden"
            variants={staggerContent}
            viewport={viewport}
            whileInView="visible"
          >
            <m.p className="job-date" variants={revealFromLeft}>
              2019 to 2022
            </m.p>
            <m.div variants={staggerContent}>
              <m.h3 variants={revealItem}>Bukalapak</m.h3>
              <m.p className="job-title" variants={revealItem}>
                Frontend Developer
              </m.p>
              <m.p variants={revealItem}>
                Worked on virtual products, web performance, and reusable frontend architecture, including a
                configurable internal transaction tool extended by multiple teams.
              </m.p>
              <m.p className="note" variants={revealItem}>
                1× Exceptional · 5× Exceeded Expectations
              </m.p>
            </m.div>
          </m.div>
        </section>

        <m.section
          aria-labelledby="approach-heading"
          initial="hidden"
          variants={staggerContent}
          viewport={viewport}
          whileInView="visible"
        >
          <m.h2 id="approach-heading" variants={revealHeading}>
            <span aria-hidden="true">##</span> how I work
          </m.h2>
          <m.p variants={revealItem}>
            I move quickly from a problem to working software, and stay involved after it ships. That means
            deciding what needs to change and taking responsibility for keeping the product useful and working.
          </m.p>
          <m.p variants={revealItem}>
            Frontend is my strongest area, but the work goes wherever the product needs it. Sometimes that means
            a backend change. Sometimes a small script or a better guide is enough.
          </m.p>
        </m.section>

        <m.section
          id="contact"
          aria-labelledby="contact-heading"
          initial="hidden"
          variants={staggerContent}
          viewport={viewport}
          whileInView="visible"
        >
          <m.h2 id="contact-heading" variants={revealHeading}>
            <span aria-hidden="true">##</span> contact
          </m.h2>
          <m.p variants={revealItem}>
            Need help with an AI workflow, platform architecture, or hands-on technical leadership? Tell me about it.
          </m.p>
          <m.ul className="links" variants={staggerContent}>
            <m.li variants={revealItem}>
              <a href="mailto:satriahelmi@gmail.com">email</a>
            </m.li>
            <m.li variants={revealItem}>
              <a href="https://www.linkedin.com/in/helmisatria/">linkedin</a>
            </m.li>
            <m.li variants={revealItem}>
              <a href="https://github.com/helmisatria">github</a>
            </m.li>
          </m.ul>
        </m.section>
          </article>
        </MotionConfig>
      </LazyMotion>
    </DocumentLayout>
  );
}
