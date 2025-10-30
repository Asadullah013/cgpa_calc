import { Link } from "react-router-dom";

export function Blog() {
  return (
    <div className="card p-4">
      <h2>Blog</h2>
      <p>Helpful guides and student tips coming your way.</p>

      <h4>Popular Articles</h4>
      <ul>
        <li>
          <Link to="/blog/gpa-vs-cgpa">GPA vs CGPA Explained</Link>
        </li>
      </ul>
    </div>
  );
}
