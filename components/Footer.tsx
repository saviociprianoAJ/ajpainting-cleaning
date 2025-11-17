export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          © {currentYear} AJ Painting &amp; Cleaning. All rights reserved.
        </div>
        <div className="footer-links">
          <span>Manchester, NH · Licensed &amp; Insured</span>
          <span>Phone: (603) 820-3263</span>
          <span>Email: ajgeneralservicess@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}
