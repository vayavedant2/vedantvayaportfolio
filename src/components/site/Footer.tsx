"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { pageLinks, profile, socials } from "@/data/profile";
import { HoverLink } from "./HoverLink";
import { gsap, prefersReducedMotion } from "./motion";
import home from "./home.module.css";
import site from "./site.module.css";

const Globe = dynamic(() => import("./Globe").then((mod) => mod.Globe), {
  ssr: false,
});

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const globe = globeRef.current;
    const name = nameRef.current;
    if (!footer || !globe || !name) return;

    if (prefersReducedMotion()) {
      gsap.set([globe, name], { opacity: 1 });
      return;
    }

    gsap.set([globe, name], { opacity: 0 });
    const globeTween = gsap.to(globe, {
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: globe,
        start: "top 88%",
        end: "top 58%",
        scrub: true,
      },
    });
    const nameTween = gsap.to(name, {
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: name,
        start: "top 92%",
        end: "top 62%",
        scrub: true,
      },
    });

    return () => {
      globeTween.scrollTrigger?.kill();
      nameTween.scrollTrigger?.kill();
      globeTween.kill();
      nameTween.kill();
    };
  }, []);

  return (
    <footer ref={footerRef} className={home.footer} id="footer">
      <h2 className={site.srOnly}>Contact and globe</h2>
      <div className={home.footerTop}>
        <div>
          <a className={home.footerMail} href={`mailto:${profile.contact.email}`}>
            {profile.contact.email}
          </a>
          <p className={home.year}>© {new Date().getFullYear()}</p>
        </div>
        <nav className={home.footerCol} aria-label="Social">
          {socials.map((item) => (
            <HoverLink key={item.label} href={item.href}>
              {item.label}
            </HoverLink>
          ))}
        </nav>
        <nav className={home.footerCol} aria-label="Pages">
          {pageLinks.map((item) => (
            <HoverLink key={item.href} href={item.href}>
              {item.label}
            </HoverLink>
          ))}
        </nav>
      </div>

      <div ref={globeRef} className={home.globeWrap}>
        <Globe />
      </div>

      <p ref={nameRef} className={home.footerName}>
        <span className={home.given}>{profile.givenName}</span>
        <span className={home.familyWrap}>
          <span className={home.family}>{profile.familyName}</span>
          <span className={home.dot} aria-hidden="true" />
        </span>
      </p>
    </footer>
  );
}
