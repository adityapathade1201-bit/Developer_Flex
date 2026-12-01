"use client";

import { ArrowUpRight, Download, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { certificates, type Certificate } from "../data/certificates";
import { SubpageHeader } from "./subpage-header";
import { useStackedCards } from "./use-stacked-cards";

export function CertificateGallery() {
  const section = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useStackedCards(section);

  useEffect(() => {
    if (!selectedCertificate) return;
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      lastTriggerRef.current?.focus();
    };
  }, [selectedCertificate]);

  function openPreview(certificate: Certificate, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setSelectedImage(0);
    setSelectedCertificate(certificate);
  }

  return (
    <main className="site-shell collection-page" ref={section}>
      <SubpageHeader />
      <section className="collection-hero" aria-labelledby="certificates-title">
        <p className="eyebrow"><span /> Verified visual records · {certificates.length} certificates</p>
        <h1 id="certificates-title">Certificates &amp;<br /><em>learning.</em></h1>
        <p>
          A chronological, scroll-stacked archive of hands-on learning. Issuers and dates appear only when they are
          verified.
        </p>
        <a
          className="resume-button"
          href="/assets/aditya-pathade-resume.pdf"
          download="Aditya-Pathade-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <Download size={15} aria-hidden="true" /> Download resume <span>PDF</span>
        </a>
      </section>

      <section className="cert-stack-section" aria-label="Certificate gallery">
        <div className="cert-stack-list">
          {certificates.map((certificate, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");
            const isReversed = index % 2 === 1;
            const stackStyle = {
              "--stack-index": index,
              "--stack-top": `${24 + Math.min(index, 6) * 8}px`,
            } as CSSProperties;

            return (
              <article
                className={`cert-stack-card ${isReversed ? "is-reversed" : ""}`}
                key={certificate.title}
                style={stackStyle}
              >
                <span className="cert-stack-shade" aria-hidden="true" />

                <div className="cert-stack-info">
                  <div className="cert-stack-meta">
                    <span className="cert-stack-num">{numberLabel} / {certificates.length}</span>
                    <span className="cert-stack-cat">{certificate.category}</span>
                  </div>

                  <h2>{certificate.title}</h2>

                  {(certificate.issuer || certificate.date) && (
                    <div className="cert-stack-issuer-row">
                      {certificate.issuer && <span>{certificate.issuer}</span>}
                      {certificate.date && <span>{certificate.date}</span>}
                    </div>
                  )}

                  <p className="cert-stack-desc">{certificate.description}</p>

                  <div className="cert-stack-learned">
                    <span>What I Learned</span>
                    <p>{certificate.learned}</p>
                  </div>

                  <div className="cert-stack-actions">
                    <button
                      type="button"
                      className="cert-view-btn"
                      onClick={(event) => openPreview(certificate, event.currentTarget)}
                    >
                      View Certificate <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    {certificate.images.length > 1 && (
                      <span className="cert-versions-tag">
                        {certificate.images.length} versions available
                      </span>
                    )}
                  </div>
                </div>

                <div className="cert-stack-media">
                  <button
                    type="button"
                    className="cert-stack-image-btn"
                    onClick={(event) => openPreview(certificate, event.currentTarget)}
                    aria-label={`Open full-size preview for ${certificate.title}`}
                  >
                    <Image
                      src={certificate.images[0]}
                      alt={`${certificate.title} certificate`}
                      width={1200}
                      height={850}
                      sizes="(max-width: 760px) 92vw, 48vw"
                      className="cert-stack-image"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {selectedCertificate && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          onClick={() => setSelectedCertificate(null)}
        >
          <div className="certificate-dialog" onClick={(event) => event.stopPropagation()}>
            <button
              ref={closeButtonRef}
              className="modal-close"
              type="button"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="certificate-modal-image">
              <Image src={selectedCertificate.images[selectedImage]} alt={selectedCertificate.title} fill sizes="95vw" />
            </div>
            <div className="certificate-modal-info">
              <div>
                <h2>{selectedCertificate.title}</h2>
                {selectedCertificate.issuer && <p className="certificate-modal-meta">{selectedCertificate.issuer}</p>}
                {selectedCertificate.date && <p className="certificate-modal-meta">{selectedCertificate.date}</p>}
                <p className="certificate-modal-learned">
                  <strong>What I learned:</strong> {selectedCertificate.learned}
                </p>
              </div>
              {selectedCertificate.images.length > 1 && (
                <div className="certificate-versions" aria-label="Certificate versions">
                  {selectedCertificate.images.map((image, index) => (
                    <button
                      className={index === selectedImage ? "is-active" : ""}
                      type="button"
                      key={image}
                      onClick={() => setSelectedImage(index)}
                    >
                      Version {index + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
