
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import {
  createComment,
  getComments,
  updateComment,
  deleteComment
} from "../services/commentService";

function CommentSection({ postId }) {
  const { currentUser } = useAuth();

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadComments = async () => {
    try {
      const data = await getComments(postId);
      setComments(data);
    } catch (err) {
      console.error("LOAD COMMENTS ERROR:", err);
      setError("Failed to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, [postId]);

  // ADD COMMENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!comment.trim() || !currentUser) return;

    try {
      setSubmitting(true);
      setError("");

      await createComment(postId, {
        text: comment.trim(),
        author: currentUser.displayName || currentUser.email,
        authorId: currentUser.uid
      });

      setComment("");
      await loadComments();
    } catch (err) {
      console.error("COMMENT ERROR:", err);
      setError("Failed to add comment.");
    } finally {
      setSubmitting(false);
    }
  };

  // START EDITING
  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  // UPDATE COMMENT
  const handleUpdate = async (commentId) => {
    if (!editText.trim()) {
      setError("Comment cannot be empty.");
      return;
    }

    try {
      setError("");

      await updateComment(postId, commentId, editText.trim());

      setEditingId(null);
      setEditText("");

      await loadComments();
    } catch (err) {
      console.error("UPDATE COMMENT ERROR:", err);
      setError("Failed to update comment.");
    }
  };

  // DELETE COMMENT
  const handleDelete = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await deleteComment(postId, commentId);

      setComments((previous) =>
        previous.filter((item) => item.id !== commentId)
      );
    } catch (err) {
      console.error("DELETE COMMENT ERROR:", err);
      setError("Failed to delete comment.");
    }
  };

  return (
    <div className="comment-section">
      <h3>Comments ({comments.length})</h3>

      <form onSubmit={handleSubmit}>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a comment..."
          rows="3"
          disabled={submitting || !currentUser}
        />

        <button
          type="submit"
          disabled={submitting || !comment.trim() || !currentUser}
        >
          {submitting ? "Posting..." : "Add Comment"}
        </button>
      </form>

      {!currentUser && <p>Login to comment.</p>}

      {error && <p className="error-message">{error}</p>}

      {loading && <p>Loading comments...</p>}

      {!loading && comments.length === 0 && (
        <p>No comments yet. Be the first to comment!</p>
      )}

      {comments.map((item) => (
        <div className="comment-card" key={item.id}>
          <strong>{item.author}</strong>

          {editingId === item.id ? (
            <>
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <button onClick={() => handleUpdate(item.id)}>
                Save
              </button>

              <button onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </>
          ) : (
            <p>{item.text}</p>
          )}

          {currentUser?.uid === item.authorId && (
            <div>
              {editingId !== item.id && (
                <button onClick={() => handleEdit(item)}>
                  Edit
                </button>
              )}

              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default CommentSection;
