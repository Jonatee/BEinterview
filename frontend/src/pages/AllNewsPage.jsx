import { useEffect, useRef, useState } from "react";
import NewsCard from "../components/NewsCard";
import api from "../api";
import { saveExternalNews } from "../storage";

const PAGE_SIZE = 3;

function AllNewsPage() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loadMoreRef = useRef(null);
  const isRequestInFlight = useRef(false);

  async function loadNews(nextPage, isInitialLoad = false) {
    if (isRequestInFlight.current) {
      return;
    }

    isRequestInFlight.current = true;

    if (isInitialLoad) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await api.get(`/news?page=${nextPage}&limit=${PAGE_SIZE}`);
      const nextItems = response.data.items || [];

      setItems((currentItems) => {
        const mergedItems = [...currentItems, ...nextItems];
        const uniqueItems = mergedItems.filter(
          (item, index, source) =>
            index === source.findIndex((candidate) => candidate.id === item.id && candidate.sourceType === item.sourceType)
        );

        return uniqueItems;
      });

      saveExternalNews(nextItems.filter((item) => item.sourceType === "external"));
      setPage(nextPage);
      setHasMore(Boolean(response.data.hasMore));
    } finally {
      isRequestInFlight.current = false;
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    loadNews(1, true);
  }, []);

  useEffect(() => {
    function handleScroll() {
      if (!hasMore || isRequestInFlight.current) {
        return;
      }

      const scrollPosition = window.innerHeight + window.scrollY;
      const triggerPoint = document.documentElement.scrollHeight - 150;

      if (scrollPosition >= triggerPoint) {
        loadNews(page + 1, false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasMore, page]);

  if (loading) {
    return <p>Loading news...</p>;
  }

  return (
    <section>
      <h2 className="mb-3">All News</h2>
      <div className="news-list">
        {items.map((item) => (
          <div className="news-list-item" key={`${item.sourceType}-${item.id}`}>
            <NewsCard item={item} />
          </div>
        ))}
      </div>
      <div ref={loadMoreRef} className="py-4 text-center">
        {loadingMore ? "Loading 3 more news..." : hasMore ? "Scroll to load 3 more news" : "No more news"}
      </div>
    </section>
  );
}

export default AllNewsPage;
