import { useEffect, useState } from "react";
import api from "../api";

const initialForm = {
  title: "",
  text: "",
  pictures: "",
  tags: "",
};

function AdminPage() {
  const [form, setForm] = useState(initialForm);
  const [localNews, setLocalNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadLocalNews() {
    setLoading(true);
    try {
      const response = await api.get("/news");
      setLocalNews(response.data.localNews || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLocalNews();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/news", form);
      setForm(initialForm);
      await loadLocalNews();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this news item?");

    if (!confirmed) {
      return;
    }

    await api.delete(`/news/${id}`);
    await loadLocalNews();
  }

  return (
    <section>
      <h2 className="mb-3">Admin Panel</h2>
      <form onSubmit={handleSubmit} className="card card-body mb-4">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input className="form-control" name="title" value={form.title} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Text</label>
          <textarea className="form-control" rows="5" name="text" value={form.text} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Pictures</label>
          <input
            className="form-control"
            name="pictures"
            value={form.pictures}
            onChange={handleChange}
            placeholder="Enter picture URLs separated by commas"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Tags</label>
          <input
            className="form-control"
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="Enter tags separated by commas"
            required
          />
        </div>

        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Create News"}
        </button>
      </form>

      <h3 className="mb-3">Created News</h3>
      {loading ? <p>Loading local news...</p> : null}
      <div className="list-group">
        {localNews.map((item) => (
          <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{item.title}</strong>
              <div>{item.tags.join(", ")}</div>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdminPage;
