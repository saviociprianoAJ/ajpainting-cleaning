"use client";

import { useState } from "react";

const paintingSlides = [
  {
    id: 1,
    before: "/aj-before-1.jpg",
    after: "/aj-after-1.jpg",
    title: "Lake house exterior repaint",
    location: "Lake Winnipesaukee, NH",
    description:
      "Full exterior repaint with updated trim color, refreshed railings and a clean, modern look.",
    badge: "Full exterior repaint",
  },
  // Quando tiver mais pares de antes/depois é só duplicar:
  // {
  //   id: 2,
  //   before: "/aj-before-2.jpg",
  //   after: "/aj-after-2.jpg",
  //   title: "Interior repaint + trim",
  //   location: "Manchester, NH",
  //   description:
  //     "Living room, kitchen and hallway repaint with bright, durable finishes.",
  //   badge: "Interior repaint",
  // },
];

export default function PaintingPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = paintingSlides[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? paintingSlides.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === paintingSlides.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* HERO PAINTING */}
      <section className="section painting-hero">
        <div className="section-inner painting-hero-inner">
          <div className="painting-hero-left">
            <div className="hero-tag painting-hero-tag">
              <span className="hero-tag-pill">INTERIOR &amp; EXTERIOR</span>
              <span>Professional painting across New Hampshire</span>
            </div>

            <h1 className="painting-hero-title">
              Interior &amp; exterior painting
              <span className="painting-hero-highlight">
                {" "}
                that actually lasts.
              </span>
            </h1>

            <p className="painting-hero-sub">
              From full exterior repaints to detailed trim, cabinets, and
              commercial spaces, AJ delivers clean lines, smooth finishes, and a
              job site that stays organized from start to finish.
            </p>

            <div className="painting-hero-badges">
              <div className="painting-hero-badge">
                Perfect prep work: washing, sanding &amp; repairs
              </div>
              <div className="painting-hero-badge">
                Premium paints chosen for New England weather
              </div>
              <div className="painting-hero-badge">
                Respectful crew that protects your home
              </div>
            </div>

            <div className="hero-cta-row" style={{ marginTop: 24 }}>
              <a href="tel:16038203263" className="btn-primary btn-lg">
                <span>Call for a painting quote</span>
                <span className="btn-arrow">→</span>
              </a>
              <a href="/#gallery" className="btn-ghost btn-lg">
                See before &amp; after projects
              </a>
            </div>

            <div className="hero-note painting-hero-note">
              Interiors · Exteriors · Trim · Cabinets · Decks · Commercial
            </div>
          </div>

          <div className="painting-hero-right">
            <div className="painting-hero-card">
              <div className="painting-hero-card-header">
                <span className="painting-pill">Exterior repaint</span>
                <span className="painting-location">
                  Lake Winnipesaukee, NH
                </span>
              </div>
              <div className="painting-hero-card-body">
                <p>
                  Full siding repaint, trim, railings, and doors with color
                  consultation and weather-ready coatings.
                </p>
                <ul className="painting-hero-list">
                  <li>Pressure washing &amp; surface prep</li>
                  <li>Scraping, sanding, and spot-priming</li>
                  <li>Two-coat system for even coverage</li>
                  <li>Clean edges around windows &amp; details</li>
                </ul>
              </div>
              <div className="painting-hero-card-footer">
                <div>
                  <div className="painting-hero-label">Typical project</div>
                  <div className="painting-hero-value">3–5 days</div>
                </div>
                <div>
                  <div className="painting-hero-label">Best for</div>
                  <div className="painting-hero-value">
                    Full exterior refresh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE TYPES */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">
            Painting services for every part of your property.
          </h2>
          <p className="section-sub">
            Whether you&apos;re refreshing one room or repainting your entire
            home, AJ plans the project around your schedule and protects your
            space at every step.
          </p>

          <div className="painting-grid">
            <div className="painting-card hover-lift">
              <div className="painting-icon-pill">Interior painting</div>
              <h3>Walls, ceilings &amp; trim</h3>
              <p>
                Smooth finishes, clean cut lines, and colors that match the way
                you live – without splatter or mess.
              </p>
              <ul className="painting-list">
                <li>Living rooms, kitchens, bedrooms</li>
                <li>Ceilings, crown moulding, baseboards</li>
                <li>Accent walls &amp; feature colors</li>
              </ul>
            </div>

            <div className="painting-card hover-lift">
              <div className="painting-icon-pill">Exterior painting</div>
              <h3>Full home exteriors</h3>
              <p>
                Protection and curb appeal for New Hampshire weather with
                durable paints and proper prep.
              </p>
              <ul className="painting-list">
                <li>Siding, trim, doors &amp; shutters</li>
                <li>Porches, railings &amp; columns</li>
                <li>Garage doors &amp; detached structures</li>
              </ul>
            </div>

            <div className="painting-card hover-lift">
              <div className="painting-icon-pill">Cabinets &amp; details</div>
              <h3>Cabinets, built-ins &amp; doors</h3>
              <p>
                Transform kitchens and built-ins with smooth, durable cabinet
                finishes and refreshed hardware.
              </p>
              <ul className="painting-list">
                <li>Kitchen &amp; bathroom cabinets</li>
                <li>Interior doors &amp; frames</li>
                <li>Built-ins, railings &amp; staircases</li>
              </ul>
            </div>

            <div className="painting-card hover-lift">
              <div className="painting-icon-pill">Decks &amp; floors</div>
              <h3>Deck staining &amp; floor coatings</h3>
              <p>
                Protect and refresh decks, porches, and concrete floors with
                stains and coatings made to last.
              </p>
              <ul className="painting-list">
                <li>Deck &amp; porch staining</li>
                <li>Basement &amp; garage floor coatings</li>
                <li>Railings &amp; outdoor structures</li>
              </ul>
            </div>

            <div className="painting-card hover-lift">
              <div className="painting-icon-pill">Commercial</div>
              <h3>Offices &amp; storefronts</h3>
              <p>
                Professional painting for small businesses that need to stay
                open, clean, and on brand.
              </p>
              <ul className="painting-list">
                <li>Retail &amp; storefronts</li>
                <li>Offices &amp; reception areas</li>
                <li>Flexible scheduling to reduce downtime</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COLOR CONSULTATION */}
      <section className="section painting-color">
        <div className="section-inner painting-color-inner">
          <div>
            <h2 className="section-title">
              Help choosing the right colors &amp; finishes.
            </h2>
            <p className="section-sub">
              Not sure which white, gray, or blue to use? AJ helps you pick
              colors that work with your light, furniture, and neighborhood.
            </p>
          </div>
          <div className="painting-color-layout">
            <div className="painting-color-card">
              <h3>Color consultation</h3>
              <p>
                We look at your existing floors, trim, and light to recommend a
                small range of colors that actually work in your space – not
                just on a paint chip.
              </p>
              <ul className="painting-list">
                <li>Recommendations for 2–3 main colors</li>
                <li>Accent options for doors &amp; details</li>
                <li>Finish choices: matte, eggshell, satin, semi-gloss</li>
              </ul>
            </div>
            <div className="painting-color-card">
              <h3>Sample testing</h3>
              <p>
                For larger projects, we can apply sample patches so you can see
                how the color behaves during the day and at night.
              </p>
              <ul className="painting-list">
                <li>On-wall test patches</li>
                <li>Daylight vs. evening comparison</li>
                <li>Adjustments before full application</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PAINTING GALLERY COM CARROSSEL */}
      <section className="section before-after painting-gallery">
        <div className="section-inner">
          <h2 className="section-title">Painting transformations.</h2>
          <p className="section-sub">
            A few examples of how a fresh coat of paint, the right prep, and
            clean lines can completely change a property.
          </p>

          <div className="painting-gallery-grid">
            {/* Carrossel de antes/depois */}
            <div className="painting-carousel">
              <div className="painting-carousel-top">
                <button
                  type="button"
                  className="painting-nav-btn"
                  onClick={goPrev}
                  aria-label="Previous project"
                >
                  ‹
                </button>
                <div className="painting-carousel-info">
                  <span className="painting-carousel-title">
                    {current.title}
                  </span>
                  <span className="painting-carousel-location">
                    {current.location}
                  </span>
                </div>
                <button
                  type="button"
                  className="painting-nav-btn"
                  onClick={goNext}
                  aria-label="Next project"
                >
                  ›
                </button>
              </div>

              <div className="ba-card hover-lift">
                <div className="ba-label-row">
                  <div className="ba-label before">Before</div>
                  <div className="ba-label after">After</div>
                </div>
                <div className="ba-images">
                  <img src={current.before} alt={`${current.title} before`} />
                  <img src={current.after} alt={`${current.title} after`} />
                </div>
                <div className="ba-caption">
                  <span className="painting-carousel-badge">
                    {current.badge}
                  </span>
                  {current.description}
                </div>
              </div>

              <div className="painting-carousel-dots">
                {paintingSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={
                      "painting-dot" +
                      (index === activeIndex ? " is-active" : "")
                    }
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>

              <div className="painting-carousel-counter">
                {activeIndex + 1} / {paintingSlides.length}
              </div>
            </div>

            {/* Bloco explicativo */}
            <div className="painting-note hover-lift">
              <h3>What you can expect on every painting job:</h3>
              <ul className="painting-list">
                <li>Furniture and floors carefully covered</li>
                <li>
                  Walls repaired before painting (holes, cracks, nail pops)
                </li>
                <li>Surfaces cleaned and primed as needed</li>
                <li>Two coat coverage for even, rich color</li>
                <li>Daily clean-up and clear communication</li>
              </ul>
              <p className="painting-small">
                Have a specific project in mind? Send us a photo and we&apos;ll
                let you know what&apos;s possible and how long it would take.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ PAINTING */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">Painting FAQs.</h2>
          <p className="section-sub">
            A few quick answers about how we handle painting projects. If you
            have something specific in mind, just call or message us.
          </p>

          <div className="faq-grid painting-faq-grid">
            <div className="faq-item">
              <h3>Do you help with small projects or only full houses?</h3>
              <p>
                We handle everything from one room and accent walls to full
                interior and exterior repainting. Tell us what you&apos;re
                thinking and we&apos;ll guide you to the best option.
              </p>
            </div>
            <div className="faq-item">
              <h3>How do you protect my home while painting?</h3>
              <p>
                We cover floors and furniture, tape where needed, and keep tools
                organized. At the end of each day, we tidy up so your home stays
                as livable as possible during the project.
              </p>
            </div>
            <div className="faq-item">
              <h3>What paint brands do you use?</h3>
              <p>
                We work with trusted brands that perform well in New Hampshire
                weather and indoor conditions. For specific projects, we can
                recommend the best line for your budget and needs.
              </p>
            </div>
            <div className="faq-item">
              <h3>How far in advance should I book?</h3>
              <p>
                Spring and summer fill up fast, especially for exterior work. If
                you have a deadline or event, it&apos;s best to contact us as
                early as possible so we can reserve your spot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section final-cta">
        <div className="section-inner final-cta-inner">
          <div className="final-cta-text">
            <h2>Ready to refresh your home with new paint?</h2>
            <p>
              Call today to talk through your project, get a clear estimate, and
              schedule a start date that works for you.
            </p>
            <p className="cta-phone">Call now: (603) 820-3263</p>
          </div>
          <div className="final-cta-actions">
            <a
              href="tel:16038203263"
              className="btn-primary btn-lg"
              style={{
                boxShadow: "none",
                background: "#111827",
                color: "#F9FAFB",
              }}
            >
              Call &amp; Book Painting Service →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
