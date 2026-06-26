import { Link } from "react-router-dom";
import blog1Data from "./blog1Data";
import blog2Data from "./blog2Data";
import blog3Data from "./blog3Data";
import blog4Data from "./blog4Data";

const blogs = [blog1Data, blog2Data, blog3Data, blog4Data];

export default function BlogFeed() {
  return (
    <div className="blog-feed">
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-preview-card">
          <img src={blog.image} alt={blog.title} />
          <h3>{blog.title}</h3>
          <p>{blog.excerpt}</p>
          <Link to={`/blog/${blog.id}`} className="read-more">
            Read More →
          </Link>
        </div>
      ))}
    </div>
  );
}
