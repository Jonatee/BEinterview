import { useEffect, useState } from "react";
import api from "../api";

function StatisticsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStatistics() {
      try {
        const response = await api.get("/statistics/views");
        setItems(response.data);
      } finally {
        setLoading(false);
      }
    }

    loadStatistics();
  }, []);

  if (loading) {
    return <p>Loading statistics...</p>;
  }

  return (
    <section>
      <h2 className="mb-3">News View Statistics</h2>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Title</th>
              <th>Source</th>
              <th>Views</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={`${item.sourceType}-${item.sourceId}`}>
                <td>{item.title}</td>
                <td>{item.sourceType}</td>
                <td>{item.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!items.length ? <p>No statistics yet.</p> : null}
    </section>
  );
}

export default StatisticsPage;
