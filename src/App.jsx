import { useEffect, useRef, useState } from "react";
import Lightbox from "./components/Lightbox";
import ProjectModal from "./components/ProjectModal";
import SiteHeader from "./components/SiteHeader";
import { usePreviewBridge } from "./hooks/usePreviewBridge";
import { useReveal } from "./hooks/useReveal";
import { fromCms } from "./lib/cmsAdapter";
import { loadContent } from "./lib/content";
import About from "./sections/About";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";

function App() {
  const [portfolio, setPortfolio] = useState(() => fromCms(loadContent()));
  const [focus, setFocus] = useState(null);
  // { kind: "detail" | "gallery", project }
  const [modal, setModal] = useState(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  useReveal(rootRef);

  // Pratinjau CMS (dev): isi diganti draf dari CMS, lalu gulir ke bagian yang sedang diedit.
  usePreviewBridge({
    onData: (db) => setPortfolio(fromCms(db)),
    onFocus: (f) => setFocus({ ...f, at: Date.now() }),
  });

  useEffect(() => {
    if (!focus) return undefined;
    const el = (focus.id && document.querySelector(`[data-pid="${focus.id}"]`)) || document.getElementById(focus.section);
    if (!el) return undefined;
    // scrollTo, bukan scrollIntoView: scrollIntoView ikut menggulir halaman CMS di luar iframe.
    const r = el.getBoundingClientRect();
    const top = focus.section === "top" && !focus.id ? 0 : r.top + window.scrollY - (focus.id ? Math.max(90, (window.innerHeight - r.height) / 2) : 90);
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    const row = el.parentElement;
    if (focus.id && row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: el.offsetLeft - row.firstElementChild.offsetLeft, behavior: "smooth" });
    }
    if (!focus.id) return undefined;
    el.classList.add("cms-focus");
    const t = setTimeout(() => el.classList.remove("cms-focus"), 1600);
    return () => clearTimeout(t);
  }, [focus, portfolio]);

  const { profile, site } = portfolio;
  const projects = portfolio.projects ?? [];
  const skills = portfolio.skills ?? [];
  const certificates = portfolio.certificates ?? [];
  const tools = skills.flatMap((skill) => skill.tools);

  const shotsFor = (project) => project.gallery ?? [];
  const texts = portfolio.texts;

  // Kunci scroll halaman saat modal / lightbox terbuka.
  useEffect(() => {
    document.documentElement.style.overflow = modal ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [modal]);

  const open = (kind, project) => {
    if (!modal) triggerRef.current = document.activeElement;
    setModal({ kind, project });
  };
  const close = () => {
    setModal(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
  };

  const modalShots = modal ? shotsFor(modal.project) : [];

  return (
    <div className="pf" ref={rootRef}>
      <div className="grain" aria-hidden="true" />
      <SiteHeader site={site} navLinks={portfolio.navLinks ?? []} />

      <main>
        <Hero
          profile={profile}
          projectCount={projects.length}
          certificateCount={certificates.length}
          tools={tools}
          texts={texts}
        />
        <About items={portfolio.aboutItems} profile={profile} skills={skills} heading={texts.aboutHeading} />
        <Education items={portfolio.educationItems} heading={texts.educationHeading} />
        <Projects
          projects={projects}
          categories={portfolio.categories}
          heading={texts.projectHeading}
          shotsFor={shotsFor}
          onGallery={(project) => open("gallery", project)}
          onDetail={(project) => open("detail", project)}
        />
        <Certificates certificates={certificates} heading={texts.certificateHeading} focusId={focus?.id} />
        <Contact site={site} profile={profile} links={portfolio.contactLinks} heading={texts.contactHeading} />
      </main>

      {modal?.kind === "detail" ? (
        <ProjectModal
          key={`detail-${modal.project.id}`}
          project={modal.project}
          hasGallery={modalShots.length > 0}
          onClose={close}
          onGallery={() => open("gallery", modal.project)}
        />
      ) : null}

      {modal?.kind === "gallery" && modalShots.length > 0 ? (
        <Lightbox
          key={`gallery-${modal.project.id}`}
          project={modal.project}
          images={modalShots}
          onClose={close}
          onDetail={() => open("detail", modal.project)}
        />
      ) : null}
    </div>
  );
}

export default App;
