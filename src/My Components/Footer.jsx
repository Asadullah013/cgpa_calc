// src/MyComponents/Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer mt-5 py-3 text-center">
      <div className="footer-links mb-2">
        <Link to="/privacy" className="footer-link">Privacy Policy</Link>
        <Link to="/terms" className="footer-link">Terms & Conditions</Link>
        <Link to="/blog" className="footer-link">Blog</Link>
      </div>

      <p className="footer-text">
        © {new Date().getFullYear()} CGPACalc. All Rights Reserved.
      </p>
    </footer>
  );
}
