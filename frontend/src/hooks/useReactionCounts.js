import { useEffect, useState } from "react";
import api from "../api";

function useReactionCounts(sourceType, sourceId) {
  const [reactions, setReactions] = useState({ likes: 0, dislikes: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sourceType || !sourceId) {
      return undefined;
    }

    let isMounted = true;

    async function loadReactions() {
      const response = await api.get(`/reactions/${sourceType}/${sourceId}`);
      if (isMounted) {
        setReactions(response.data);
      }
    }

    loadReactions();
    const timer = setInterval(loadReactions, 5000);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, [sourceId, sourceType]);

  async function handleReact(type, title) {
    setLoading(true);
    try {
      const response = await api.post(`/news/${sourceType}/${sourceId}/react`, {
        type,
        title,
      });
      setReactions(response.data);
    } finally {
      setLoading(false);
    }
  }

  return {
    reactions,
    loading,
    handleReact,
  };
}

export default useReactionCounts;
