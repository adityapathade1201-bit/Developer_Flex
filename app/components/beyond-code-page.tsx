"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { beyondCodeData } from "../data/beyond-code";
import { SubpageHeader } from "./subpage-header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BeyondCodePage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.utils.toArray<HTMLElement>(".beyond-reveal", pageRef.current).forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 86%" },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>(".beyond-section-header", pageRef.current).forEach((header) => {
      gsap.to(header, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: header,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    gsap.fromTo(
      ".skill-group",
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".skills-grid", start: "top 84%" },
      },
    );

    gsap.fromTo(
      ".skill-tags li",
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.02,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".skills-grid", start: "top 82%" },
      },
    );

    gsap.fromTo(
      ".about-facet",
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".about-facets", start: "top 84%" },
      },
    );
  }, { scope: pageRef });

  const { hero, about, skills, educationAndExperience, highlights } = beyondCodeData;

  return (
    <main className="site-shell collection-page beyond-page" ref={pageRef}>
      <SubpageHeader />

      <section className="collection-hero" aria-labelledby="beyond-title">
        <p className="eyebrow"><span /> {hero.eyebrow}</p>
        <h1 id="beyond-title">{hero.title} <em>{hero.titleEmphasis}</em></h1>
        <p>{hero.intro}</p>
      </section>

      <section className="beyond-section" aria-labelledby="about-heading">
        <div className="beyond-section-header beyond-reveal">
          <p className="eyebrow"><span /> {about.eyebrow}</p>
          <h2 id="about-heading">{about.heading} <em>{about.headingEmphasis}</em></h2>
        </div>

        <div className="about-layout">
          <div className="about-narrative beyond-reveal">
            <p className="about-lead">{about.lead}</p>
            <p className="about-body">{about.body}</p>
          </div>

          <div className="about-facets">
            {about.facets.map((facet) => (
              <article className="about-facet" key={facet.title}>
                <span>{facet.number}</span>
                <h3>{facet.title}</h3>
                <p>{facet.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="beyond-section" aria-labelledby="skills-heading">
        <div className="beyond-section-header beyond-reveal">
          <p className="eyebrow"><span /> {skills.eyebrow}</p>
          <h2 id="skills-heading">{skills.heading} <em>{skills.headingEmphasis}</em></h2>
          <p className="beyond-section-intro">{skills.intro}</p>
        </div>

        <div className="skills-grid">
          {skills.groups.map((group) => (
            <article className="skill-group" key={group.title}>
              <div className="skill-group-head">
                <span>{group.number}</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-tags" aria-label={group.title}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="beyond-section" aria-labelledby="edu-exp-heading">
        <div className="beyond-section-header beyond-reveal">
          <p className="eyebrow"><span /> {educationAndExperience.eyebrow}</p>
          <h2 id="edu-exp-heading">
            {educationAndExperience.heading} <em>{educationAndExperience.headingEmphasis}</em>
          </h2>
        </div>

        <div className="edu-exp-grid">
          <div className="edu-exp-column beyond-reveal">
            <p className="edu-exp-label">Education</p>
            {educationAndExperience.education.map((item) => (
              <article className="beyond-edu-card" key={item.institution}>
                <p className="beyond-edu-period">{item.period}</p>
                <h3>{item.institution}</h3>
                <p className="beyond-edu-role">{item.credential}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>

          <div className="edu-exp-column beyond-reveal">
            <p className="edu-exp-label">Experience</p>
            {educationAndExperience.experience.map((item) => (
              <article className="beyond-edu-card" key={`${item.organization}-${item.period}`}>
                <p className="beyond-edu-period">{item.period}</p>
                <h3>{item.organization}</h3>
                <p className="beyond-edu-role">{item.role}</p>
                <p>{item.summary}</p>
                <div className="tech-badges" aria-label={`${item.organization} key skills`}>
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="beyond-section" aria-labelledby="highlights-heading">
        <div className="beyond-section-header beyond-reveal">
          <p className="eyebrow"><span /> {highlights.eyebrow}</p>
          <h2 id="highlights-heading">{highlights.heading} <em>{highlights.headingEmphasis}</em></h2>
        </div>

        <div className="beyond-grid" aria-label="Beyond the code highlights">
          {highlights.items.map((item) => (
            <article className="beyond-card beyond-reveal" key={item.title}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
