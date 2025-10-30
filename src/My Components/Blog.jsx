import { Link } from "react-router-dom";

export function Blog() {
  return (
    <div className="container py-5">
      <div className="page-card">
        <h2>Blog</h2>
        <p>Helpful guides and student tips coming your way.</p>

        <h4>Popular Articles</h4>
        <ul>
          <li>
            <Link to="/blog/gpa-vs-cgpa">GPA vs CGPA Explained</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
