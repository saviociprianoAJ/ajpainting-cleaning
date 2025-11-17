export default function CleaningPage() {
  return (
    <main className="cleaning-page">
      {/* HERO ==================================================== */}
      <section className="cleaning-hero">
        <div className="container hero-inner">
          {/* LEFT – COPY */}
          <div className="hero-content">
            <p className="eyebrow">House Cleaning Services in Manchester, NH</p>
            <h1>Spotless home, more free time for you.</h1>

            <p className="hero-subtitle">
              AJ Painting and Cleaning takes care of your home from top to
              bottom – weekly maintenance, deep cleaning, move-in / move-out and
              post-construction. Trusted professionals, safe products, and a
              team that speaks your language.
            </p>

            <div className="hero-ctas">
              <a href="tel:16038203263" className="btn btn-primary">
                Call Now for a Free Cleaning Quote
              </a>
              <a href="tel:16038203263" className="btn btn-outline">
                Or Call (603) 820-3263
              </a>
            </div>

            <div className="hero-badges">
              <span>• Fully insured &amp; bonded</span>
              <span>• Local family-owned business</span>
              <span>• Flexible weekly, bi-weekly &amp; monthly plans</span>
            </div>
          </div>

          {/* RIGHT – IMAGES */}
          <div className="hero-media">
            {/* MAIN LIVING ROOM PHOTO */}
            <div className="hero-main-photo">
              <img
                src="/sala-estar.jpg"
                alt="Bright living room cleaned by AJ Painting and Cleaning"
              />
              <div className="hero-photo-badge">
                Manchester, NH • Residential Cleaning
              </div>
            </div>

            {/* BEFORE / AFTER */}
            <div className="before-after-row">
              <div className="before-after-card">
                <span className="badge-before">BEFORE</span>
                <img
                  src="/cleaning-bathroom-before.jpg"
                  alt="Bathroom before professional cleaning"
                />
              </div>

              <div className="before-after-card after">
                <span className="badge-after">AFTER</span>
                <img
                  src="/cleaning-bathroom-after.jpg"
                  alt="Bathroom after professional cleaning"
                />
              </div>
            </div>

            <p className="before-after-caption">
              We turn messy, dusty spaces into fresh, clean and organized homes.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE TYPES =========================================== */}
      <section className="section services-types" id="services">
        <div className="container">
          <header className="section-header">
            <h2>House Cleaning Services We Offer</h2>
            <p>
              Choose the type of cleaning that fits your home, schedule and
              lifestyle.
            </p>
          </header>

          <div className="services-grid">
            {/* RECURRING CLEANING */}
            <article className="service-card">
              <div
                className="service-image-wrapper"
                style={{
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                <img
                  src="/cleaning-recurring.jpg"
                  alt="Professional cleaning a cozy living room"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div className="service-card-body">
                <h3>Recurring Cleaning</h3>
                <p>
                  Weekly, bi-weekly or monthly visits to keep kitchens,
                  bathrooms, bedrooms and common areas always under control.
                </p>
                <ul>
                  <li>Dusting and wiping surfaces &amp; countertops</li>
                  <li>Sanitized bathrooms and fixtures</li>
                  <li>Vacuuming and mopping all floors</li>
                  <li>Beds made and general tidy-up</li>
                </ul>
              </div>
            </article>

            {/* DEEP CLEANING */}
            <article className="service-card">
              <div
                className="service-image-wrapper"
                style={{
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                <img
                  src="/cleaning-deep.jpg"
                  alt="Detail of deep cleaning on bathroom tiles"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div className="service-card-body">
                <h3>Deep Cleaning</h3>
                <p>
                  A detailed top-to-bottom clean – perfect when it&apos;s been a
                  while, before guests arrive or before you start recurring
                  service.
                </p>
                <ul>
                  <li>Baseboards, doors and detailed dusting</li>
                  <li>Behind / under furniture when accessible</li>
                  <li>Built-up dust and grease removal</li>
                  <li>Extra attention to kitchen and bathrooms</li>
                </ul>
              </div>
            </article>

            {/* MOVE-IN / MOVE-OUT */}
            <article className="service-card">
              <div
                className="service-image-wrapper"
                style={{
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                <img
                  src="/cleaning-move.jpg"
                  alt="Moving boxes in a clean empty living room"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div className="service-card-body">
                <h3>Move-In / Move-Out</h3>
                <p>
                  Handing keys to a landlord or moving into a new place? We make
                  sure everything looks, smells and feels truly clean.
                </p>
                <ul>
                  <li>Inside cabinets and closets (on request)</li>
                  <li>Full kitchen clean (stove, outside of fridge &amp; more)</li>
                  <li>Bathrooms shining and ready to use</li>
                  <li>Vacuumed and mopped floors throughout</li>
                </ul>
              </div>
            </article>

            {/* POST-CONSTRUCTION */}
            <article className="service-card">
              <div
                className="service-image-wrapper"
                style={{
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                <img
                  src="/cleaning-post.jpg"
                  alt="Worker cleaning dust from a renovated floor"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div className="service-card-body">
                <h3>Post-Construction Cleaning</h3>
                <p>
                  After renovation or painting, we remove fine dust and
                  leftover debris so you can finally enjoy the result.
                </p>
                <ul>
                  <li>Dust removal from surfaces and baseboards</li>
                  <li>Windows, glass and frames (on request)</li>
                  <li>Detail work on corners and trim</li>
                  <li>Floors cleaned and safe to walk on</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHY US ================================================== */}
      <section className="section why-us">
        <div className="container">
          <header className="section-header">
            <h2>Why Choose AJ for Your House Cleaning?</h2>
            <p>
             Inspired by the standards of major national brands,
            but with the personalized attention that only a homemaker knows how to give, NH.

            </p>
          </header>

          <div className="features-grid">
            <article className="feature-card">
              <h3>Professionals You Can Trust</h3>
              <p>
                Background-checked, trained and supervised team members. We
                enter your home with respect, care and responsibility.
              </p>
            </article>

            <article className="feature-card">
              <h3>Custom Cleaning Plans</h3>
              <p>
                Every home is different. We build a cleaning plan around your
                rooms, lifestyle, pets and preferences – one-time or recurring.
              </p>
            </article>

            <article className="feature-card">
              <h3>Safe &amp; Effective Products</h3>
              <p>
                We use quality products chosen for safety and performance,
                keeping your family, pets and surfaces in mind.
              </p>
            </article>

            <article className="feature-card">
              <h3>Easy Communication</h3>
              <p>
                Simple communication by phone, text or email. You speak directly
                with real people – no call centers or confusion.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS =========================================== */}
      <section className="section how-it-works">
        <div className="container">
          <header className="section-header">
            <h2>How Our Cleaning Process Works</h2>
            <p>Simple, transparent and stress-free.</p>
          </header>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">1</span>
              <h3>Call and Tell Us About Your Home</h3>
              <p>
                You call or text us, share the number of bedrooms, bathrooms,
                pets and what kind of cleaning you&apos;re looking for.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">2</span>
              <h3>We Build a Custom Plan &amp; Price</h3>
              <p>
                Together we define frequency, level of detail (recurring, deep,
                move-in / move-out, post-construction) and your budget.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">3</span>
              <h3>Cleaning Day</h3>
              <p>
                Our team arrives on time, with all supplies and equipment, and
                follows a clear checklist made for your home.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">4</span>
              <h3>Enjoy Your Fresh, Clean Home</h3>
              <p>
                You walk back into a fresh, great-smelling, organized space –
                with more time to focus on work, family and rest.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS =========================================== */}
      <section className="section testimonials">
        <div className="container">
          <header className="section-header">
            <h2>What Our Clients Are Saying</h2>
            <p>
              Real clients in Manchester, NH and nearby towns who already trust
              AJ Painting and Cleaning.
            </p>
          </header>

          <div className="testimonials-grid">
            <article className="testimonial-card">
              <p className="quote">
                “They arrived on time and did an amazing job. Our kitchen and
                bathrooms have never been this clean. We already booked the next
                visit.”
              </p>
              <p className="author">— Sarah M., Manchester NH</p>
            </article>

            <article className="testimonial-card">
              <p className="quote">
                “Very professional, detailed and respectful with our home. We
                love coming back from work to a fresh, clean house.”
              </p>
              <p className="author">— John &amp; Emily, Hooksett NH</p>
            </article>

            <article className="testimonial-card">
              <p className="quote">
                “We hired AJ for a move-out cleaning and they exceeded
                expectations. The place looked better than when we moved in.”
              </p>
              <p className="author">— Carlos R., Bedford NH</p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICE AREA =========================================== */}
      <section className="section service-area">
        <div className="container service-area-inner">
          <div>
            <h2>Service Areas</h2>
            <p>
              We proudly serve Manchester, NH and surrounding areas. Not sure if
              we cover your address? Just reach out and we&apos;ll confirm.
            </p>

            <ul className="areas-list">
              <li>Manchester, NH</li>
              <li>Hooksett, NH</li>
              <li>Bedford, NH</li>
              <li>Goffstown, NH</li>
              <li>Other nearby towns on request</li>
            </ul>
          </div>

          <div className="service-area-card">
            <h3>Not sure if we cover your location?</h3>
            <p>Send us your address and we&apos;ll check availability fast.</p>
            <a href="tel:16038203263" className="btn btn-primary">
              Call to Check Availability
            </a>
          </div>
        </div>
      </section>

      {/* FAQ ===================================================== */}
      <section className="section faq">
        <div className="container">
          <header className="section-header">
            <h2>Cleaning FAQ</h2>
            <p>Common questions about our residential cleaning services.</p>
          </header>

          <div className="faq-grid">
            <article className="faq-item">
              <h3>Do I need to be home during the cleaning?</h3>
              <p>
                You don&apos;t have to. Many clients prefer to leave and come
                back to everything ready. We can agree on the safest way to
                access your home.
              </p>
            </article>

            <article className="faq-item">
              <h3>Do you bring your own supplies?</h3>
              <p>
                Yes, we bring all products and equipment needed. If you have a
                specific product you prefer, we can use it as well.
              </p>
            </article>

            <article className="faq-item">
              <h3>Is your team insured?</h3>
              <p>
                Yes. We are fully insured and take the safety of your home,
                family and our team very seriously.
              </p>
            </article>

            <article className="faq-item">
              <h3>Can I reschedule or cancel an appointment?</h3>
              <p>
                Of course. We only ask for reasonable notice (for example 24–48
                hours) so we can adjust our schedule without issues.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FINAL CTA – ONLY CALL ================================ */}
      <section className="section final-cta" id="quote">
        <div className="container final-cta-inner">
          <div className="final-cta-text">
            <h2>Ready for a Cleaner Home?</h2>
            <p>
              A quick call is all it takes to get pricing and schedule your
              first visit. No long contracts, no pressure.
            </p>

            <ul className="final-benefits">
              <li>Flexible plans – no long-term commitment</li>
              <li>Professional, respectful cleaning team</li>
              <li>Service available in English and Portuguese</li>
            </ul>

            <p className="cta-phone">Call now: (603) 820-3263</p>

            <a href="tel:16038203263" className="btn btn-primary btn-lg">
              Call &amp; Book Your Cleaning →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
