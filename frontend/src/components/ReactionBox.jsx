function ReactionBox({ reactions, onReact, loading }) {
  return (
    <div className="d-flex gap-2 flex-wrap">
      <button className="btn btn-success" onClick={() => onReact("like")} disabled={loading}>
        Like ({reactions.likes})
      </button>
      <button className="btn btn-danger" onClick={() => onReact("dislike")} disabled={loading}>
        Dislike ({reactions.dislikes})
      </button>
    </div>
  );
}

export default ReactionBox;
