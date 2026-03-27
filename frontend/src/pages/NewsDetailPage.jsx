import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import api from "../api";
import { readExternalNews } from "../storage";
import ReactionBox from "../components/ReactionBox";
import useReactionCounts from "../hooks/useReactionCounts";

function NewsDetailPage() {
  const { sourceType, id } = useParams();
  const location = useLocation();
  const [item, setItem] = useState(location.state?.item || null);
  const [loading, setLoading] = useState(!location.state?.item);
  const { reactions, loading: reactionLoading, handleReact } = useReactionCounts(sourceType, id);

  useEffect(() => {
    async function resolveNewsItem() {
      if (location.state?.item) {
        setLoading(false);
        return;
      }

      if (sourceType === "external") {
        const cachedItems = readExternalNews();
        const cachedItem = cachedItems.find((newsItem) => newsItem.id === id);
        setItem(cachedItem || null);
        setLoading(false);
        return;
      }

      if (sourceType === "local") {
        const response = await api.get(`/news/local/${id}`);
        setItem(response.data);
        setLoading(false);
      }
    }

    resolveNewsItem();
  }, [id, location.state, sourceType]);

  useEffect(() => {
    if (!item) {
      return;
    }

    api.post("/views", {
      sourceType,
      sourceId: id,
      title: item.title,
    });
  }, [id, item, sourceType]);

  if (loading) {
    return <p>Loading news details...</p>;
  }

  if (!item) {
    return <p>News details are not available. Please open this item from the All News page first.</p>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-start mb-3 gap-3 flex-wrap">
        <div>
          <h2>{item.title}</h2>
          <div className="d-flex gap-2 flex-wrap">
            {item.tags.map((tag) => (
              <Link key={tag} to={`/tags/${tag}`} className="badge text-bg-secondary text-decoration-none">
                {tag}
              </Link>
            ))}
          </div>
        </div>
        <ReactionBox
          reactions={reactions}
          onReact={(type) => handleReact(type, item.title)}
          loading={reactionLoading}
        />
      </div>

      {item.pictures?.map((picture) => (
        <img key={picture} src={picture} alt={item.title} className="img-fluid rounded mb-3 news-detail-image" />
      ))}

      <p className="mb-3">{item.text}</p>

      {item.url ? (
        <p>
          Original source:{" "}
          <a href={item.url} target="_blank" rel="noreferrer">
            Open article
          </a>
        </p>
      ) : null}
    </section>
  );
}

export default NewsDetailPage;
