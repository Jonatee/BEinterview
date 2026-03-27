import { Link } from "react-router-dom";

function NewsCard({ item }) {
  return (
    <div className="card h-100">
      {item.pictures?.[0] ? (
        <img src={item.pictures[0]} className="card-img-top news-image" alt={item.title} />
      ) : null}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.title}</h5>
        <p className="card-text flex-grow-1">{item.text.slice(0, 120)}...</p>
        <div className="mb-3">
          {item.tags.map((tag) => (
            <Link
              key={`${item.id}-${tag}`}
              to={`/tags/${tag}`}
              className="badge text-bg-secondary me-2 text-decoration-none"
            >
              {tag}
            </Link>
          ))}
        </div>
        <Link
          to={`/news/${item.sourceType}/${item.id}`}
          state={{ item }}
          className="btn btn-primary"
        >
          View News
        </Link>
      </div>
    </div>
  );
}

export default NewsCard;
