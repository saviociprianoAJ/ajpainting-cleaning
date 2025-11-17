"use client";

import { useState } from "react";

function BeforeAfterSlider() {
  const [value, setValue] = useState(50);

  return (
    <div className="ba-slider hover-lift">
      <div className="ba-slider-label-row">
        <span className="ba-label before">Before</span>
        <span className="ba-label after">After</span>
      </div>
      <div className="ba-slider-inner">
        <img
          src="/aj-before-1.jpg"
          alt="Before exterior painting"
          className="ba-slider-img"
        />
        <div
          className="ba-slider-after-mask"
          style={{ width: `${value}%` }}
        >
          <img
            src="/aj-after-1.jpg"
            alt="After exterior painting"
            className="ba-slider-img"
          />
        </div>
        <div
          className="ba-slider-handle"
          style={{ left: `${value}%` }}
        >
          <div className="ba-slider-handle-dot" />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="ba-slider-range"
        aria-label="Slide to compare before and after"
      />
      <div className="ba-caption">
        Drag to see the transformation of this New England home.
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero fade-in">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-tag">
              <span className="hero-tag-pill">TOP-RATED</span>
              <span>Premium Painting &amp; Cleaning in New Hampshire</span>
            </div>

            <h1>Your Home. Cleaner. Brighter. Better.</h1>

            <p className="hero-sub">
              Professional painting and deep cleaning for homes and businesses
              within 60km of Manchester, NH. Fast response, flawless results,
              and service you can trust.
            </p>

            <div className="hero-badges">
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Licensed &amp; Insured
              </div>
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                5-Star Google Reviews
              </div>
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Brazilian-Owned · American Standards
              </div>
            </div>

            <div className="hero-cta-row">
              <a href="tel:16038203263" className="btn-primary btn-lg">
                <span>Call Now</span>
                <span className="btn-arrow">→</span>
              </a>
              <a href="#estimate" className="btn-ghost btn-lg">
                Get a Free Estimate
              </a>
            </div>

            <div className="hero-note">
              No obligation · Fast quotes · Residential &amp; commercial
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card-main float-up">
              <img
  className="hero-house-img"
  src="/hero-house.jpg"
  alt="Painted New England style house"
/>

              <div className="hero-card-caption">
                <div>
                  <strong>Exterior repaint · Manchester, NH</strong>
                  <div className="hero-card-sub">
                    Full siding + trim + porch refresh.
                  </div>
                </div>
                <div className="hero-card-time">
                  <div></div>
                  <div className="hero-card-time-highlight">15 days</div>
                </div>
              </div>
              <div className="hero-chip-row">
                <div className="hero-chip">Exterior painting</div>
                <div className="hero-chip">Pressure washing</div>
                <div className="hero-chip">Color refresh</div>
              </div>
            </div>

            <div className="hero-float-card float-pulse">
              <div className="hero-float-label">Since launch</div>
              <div className="hero-float-number">+150</div>
              <div className="hero-float-sub">
                Homes &amp; businesses transformed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="section fade-in delay-1"
        style={{ background: "#FFFFFF" }}
      >
        <div className="section-inner">
          <h2 className="section-title">
            Premium home services, one trusted team.
          </h2>
          <p className="section-sub">
            From full exterior transformations to hotel-level cleaning, AJ
            handles every detail with care, speed, and craftsmanship.
          </p>

          <div className="services-split">
            {/* Painting card */}
            <div className="service-card hover-lift">
              <div className="service-pill">Painting · Renovation</div>
              <h3>Painting Services</h3>
              <p>
                Interior, exterior, and commercial painting with meticulous prep
                work, premium materials, and razor-sharp lines.
              </p>
              <div className="service-list">
                <span className="service-tag">Interior &amp; exterior</span>
                <span className="service-tag">Commercial spaces</span>
                <span className="service-tag">Storefront restoration</span>
                <span className="service-tag">Cabinet refinishing</span>
                <span className="service-tag">Floor renovation</span>
                <span className="service-tag">Wood staining</span>
              </div>
              <a href="/painting" className="service-link">
                Explore painting services →
              </a>
            </div>

            {/* Cleaning card */}
            <div className="service-card hover-lift">
              <div className="service-pill">Cleaning · Maintenance</div>
              <h3>Cleaning Services</h3>
              <p>
                Recurring, deep, move-in/out, and post-construction cleaning
                for houses, apartments, and condos across New Hampshire.
              </p>
              <div className="service-list">
                <span className="service-tag">Recurring cleaning</span>
                <span className="service-tag">Deep cleaning</span>
                <span className="service-tag">Move-in / move-out</span>
                <span className="service-tag">Post-construction</span>
                <span className="service-tag">Bathrooms &amp; kitchens</span>
                <span className="service-tag">Apartments &amp; condos</span>
              </div>
              <a href="/cleaning" className="service-link">
                Explore cleaning services →
              </a>
            </div>
          </div>

          <div className="stats-bar">
            <div className="stat-card">
              <div className="stat-number">5.0★</div>
              <div>Average rating from Google reviews.</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">60km</div>
              <div>Service radius from Manchester, NH.</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">2-in-1</div>
              <div>Painting + cleaning from a single team.</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY AJ */}
      <section id="why" className="section fade-in delay-2">
        <div className="section-inner">
          <h2 className="section-title">Why homeowners choose AJ.</h2>
          <p className="section-sub">
            A small, detail-obsessed team focused on reliability, clear
            communication, and results that feel better every time you walk
            into your home.
          </p>

          <div className="why-grid">
            <div className="why-card">
              <h3>Fast, clear communication</h3>
              <p>
                From the first message to the final walkthrough, you always know
                who&apos;s coming, what&apos;s happening, and when we&apos;ll
                be done.
              </p>
            </div>
            <div className="why-card">
              <h3>Respect for your home</h3>
              <p>
                Floors, furniture, and belongings are always protected. We leave
                your home cleaner than we found it – every single time.
              </p>
            </div>
            <div className="why-card">
              <h3>Premium materials</h3>
              <p>
                We select paints and cleaning products that deliver a durable,
                beautiful finish while respecting your space and family.
              </p>
            </div>
            <div className="why-card">
              <h3>One trusted team</h3>
              <p>
                Painting and cleaning done by the same company means fewer
                vendors, less stress, and a smoother experience for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section fade-in delay-3">
        <div className="section-inner">
          <h2 className="section-title">How the process works.</h2>
          <p className="section-sub">
            Simple, organized, and designed so you don&apos;t need to worry
            about anything.
          </p>

          <div className="process-steps">
            <div className="process-step">
              <span className="process-number">1</span>
              <h3>Request your quote</h3>
              <p>
                Call, text, or message us with a few details about your home or
                business.
              </p>
            </div>
            <div className="process-step">
              <span className="process-number">2</span>
              <h3>On-site visit &amp; estimate</h3>
              <p>
                We visit, take measurements, discuss colors and priorities, and
                send a clear, itemized estimate.
              </p>
            </div>
            <div className="process-step">
              <span className="process-number">3</span>
              <h3>Schedule &amp; preparation</h3>
              <p>
                We lock dates, protect your floors and furniture, and prep
                surfaces the right way.
              </p>
            </div>
            <div className="process-step">
              <span className="process-number">4</span>
              <h3>Work &amp; final clean</h3>
              <p>
                Our team completes the painting or cleaning and leaves
                everything tidy and ready to enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section id="gallery" className="section before-after fade-in delay-4">
        <div className="section-inner">
          <h2 className="section-title">See the difference.</h2>
          <p className="section-sub">
            Real projects from New Hampshire homeowners and businesses.
          </p>

          {/* Slider interativo */}
          

          <div className="ba-grid">
            <div className="ba-card hover-lift">
              <div className="ba-label-row">
                <div className="ba-label before">Before</div>
                <div className="ba-label after">After</div>
              </div>
              <div className="ba-images">
                <img src="/aj-before-1.jpg" alt="Before exterior painting" />
                <img src="/aj-after-1.jpg" alt="After exterior painting" />
              </div>
              <div className="ba-caption">
                Exterior repaint + trim refresh for a classic New England home.
              </div>
            </div>

            <div className="ba-card hover-lift">
              <div className="ba-label-row">
                <div className="ba-label before">Before</div>
                <div className="ba-label after">After</div>
              </div>
              <div className="ba-images">
                <img src="/before-cleaning.png" alt="Before deep cleaning" />
                <img src="/after-cleaning.png" alt="After deep cleaning" />
              </div>
              <div className="ba-caption">
                Deep cleaning + organization for a high-traffic living space.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA INTERMEDIÁRIA */}
      <section className="section mid-cta fade-in">
        <div className="section-inner mid-cta-inner">
          <div>
            <h2>Thinking about painting or a deep clean?</h2>
            <p>
              Send us a message or call today and we&apos;ll help you plan the
              best way to refresh your home or business.
            </p>
          </div>
          <div className="mid-cta-actions">
            <a href="tel:16038203263" className="btn-primary btn-lg">
              Call (603) 820-3263
            </a>
            <a
              href="https://wa.me/16038203263"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost btn-lg"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="section fade-in delay-1">
        <div className="section-inner">
          <h2 className="section-title">What homeowners are saying.</h2>
          <p className="section-sub">
            Real feedback from AJ Painting &amp; Cleaning clients.
          </p>

          <div className="reviews-grid">
            <div className="review-card hover-lift">
              <div className="review-stars">★★★★★</div>
              Best painting and cleaning team we&apos;ve ever hired. They
              handled our exterior repaint and a full deep clean before a family
              event. Professional, on time, and the house looked incredible.
              <div className="review-name">Jennifer R. · Bedford, NH</div>
            </div>

            <div className="review-card hover-lift">
              <div className="review-stars">★★★★★</div>
              Our storefront looks brand new. They power washed, repainted, and
              cleaned everything inside before reopening. Huge difference in how
              customers see our business.
              <div className="review-name">Mark T. · Manchester, NH</div>
            </div>

            <div className="review-card hover-lift">
              <div className="review-stars">★★★★★</div>
              They clean our home every two weeks and the quality is consistent
              every single visit. Reliable, trustworthy, and very detailed.
              <div className="review-name">Sarah P. · Londonderry, NH</div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section fade-in delay-2">
        <div className="section-inner about-grid">
          <div>
            <h2 className="section-title">About AJ Painting &amp; Cleaning.</h2>
            <p className="section-sub">
              AJ is a Brazilian-led team serving New Hampshire with a mix of
              Brazilian work ethic and American standards of quality and safety.
            </p>
          </div>
          <div className="about-text">
            <p>
              We started by helping friends and neighbors refresh their spaces,
              and quickly grew through referrals from happy clients who loved
              how organized, respectful, and detailed our work is.
            </p>
            <p>
              Today, we serve homeowners and small businesses across the
              Manchester area with painting, cleaning, and ongoing maintenance –
              always with clear communication, clean job sites, and results that
              feel good to come home to.
            </p>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section id="areas" className="section areas fade-in delay-3">
        <div className="section-inner">
          <h2 className="section-title">Proudly serving New Hampshire.</h2>
          <p className="section-sub">
            AJ Painting &amp; Cleaning serves Manchester and surrounding cities
            within a 60km radius.
          </p>

          <div className="area-tags">
            <span className="area-tag">Manchester, NH</span>
            <span className="area-tag">Bedford</span>
            <span className="area-tag">Hooksett</span>
            <span className="area-tag">Auburn</span>
            <span className="area-tag">Londonderry</span>
            <span className="area-tag">Derry</span>
            <span className="area-tag">Salem</span>
            <span className="area-tag">Merrimack</span>
            <span className="area-tag">Nashua</span>
            <span className="area-tag">Concord</span>
            <span className="area-tag">Goffstown</span>
            <span className="area-tag">Hudson</span>
            <span className="area-tag">Windham</span>
            <span className="area-tag">Raymond</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section fade-in delay-4">
        <div className="section-inner">
          <h2 className="section-title">Frequently asked questions.</h2>
          <p className="section-sub">
            A few quick answers. If you still have questions, just call or send
            us a message.
          </p>

          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do you bring all materials and equipment?</h3>
              <p>
                Yes. For both painting and cleaning, our team arrives with all
                tools, products, and protection materials needed for the job.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do I need to be home during the service?</h3>
              <p>
                Not necessarily. Many clients prefer to give us access and come
                back to a finished, clean space. We can adapt to what feels
                best for you.
              </p>
            </div>
            <div className="faq-item">
              <h3>How soon can you start?</h3>
              <p>
                It depends on the size of the project and our current schedule,
                but we&apos;ll always give you honest timelines from day one.
              </p>
            </div>
            <div className="faq-item">
              <h3>What areas do you serve?</h3>
              <p>
                We&apos;re based in Manchester and typically serve up to 60km
                around the city. If you&apos;re not sure, send us your address
                and we&apos;ll confirm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="estimate" className="section final-cta fade-in delay-5">
        <div className="section-inner final-cta-inner">
          <div className="final-cta-text">
            <h2>Ready to transform your home?</h2>
            <p>
              Request your free estimate today and get scheduled fast for
              painting, cleaning, or both.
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
              Call &amp; Book Your Service →
            </a>
          </div>
        </div>
      </section>

      {/* WHATSAPP FLOAT BUTTON */}
      <a
        href="https://wa.me/16038203263"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <span className="whatsapp-dot" />
        <span>WhatsApp Now</span>
      </a>
    </>
  );
}
