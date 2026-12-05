
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  getPost,
  updatePost
} from "../services/postService";

function EditPost() {
  const { postId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPost = async () => {
      try {
        const post = await getPost(postId);

        if (!post) {
          setError("Post not found.");
          return;
        }

        if (post.authorId !== currentUser?.uid) {
          setError("You cannot edit another user's post.");
          return;
        }

        setTitle(post.title || "");
        setContent(post.content || "");
      } catch (err) {
        console.error("LOAD ERROR:", err);
        setError("Failed to load post.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [postId, currentUser]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);

      await updatePost(postId, {
        title: title.trim(),
        content: content.trim()
      });

      navigate("/dashboard");
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      setError("Failed to update post.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading post...</p>;
  }

  return (
    <div className="create-post-container">
      <form
        onSubmit={handleUpdate}
        className="create-post-form"
      >
        <h2>Edit Blog Post</h2>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!error && (
          <>
            <label>Post Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={saving}
              required
            />

            <label>Post Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="8"
              disabled={saving}
              required
            />

            <button type="submit" disabled={saving}>
              {saving ? "Updating..." : "Save Changes"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default EditPost;
