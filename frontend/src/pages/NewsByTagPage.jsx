import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import api from "../api";
import { readExternalNews } from "../storage";

function NewsByTagPage() {
  const { tagName } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNewsByTag() {
      try {
        const response = await api.get(`/news/tag/${tagName}`);
        const externalItems = readExternalNews().filter((item) => item.tags.includes(tagName));
        setItems([...response.data, ...externalItems]);
      } finally {
        setLoading(false);
      }
    }

    loadNewsByTag();
  }, [tagName]);

  if (loading) {
    return <p>Loading tagged news...</p>;
  }

  return (
    <section>
      <h2 className="mb-3">News by tag: {tagName}</h2>
      <div className="news-list">
        {items.map((item) => (
          <div className="news-list-item" key={`${item.sourceType}-${item.id}`}>
            <NewsCard item={item} />
          </div>
        ))}
      </div>
      {!items.length ? <p className="mt-3">No news found for this tag.</p> : null}
    </section>
  );
}

export default NewsByTagPage;
