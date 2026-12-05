
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { createPost } from "../services/postService";

function CreatePost() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!currentUser) {
      setError("Please log in first.");
      return;
    }

    try {
      setLoading(true);

      await createPost({
        title: title.trim(),
        content: content.trim(),
        author: currentUser.displayName || currentUser.email,
        authorId: currentUser.uid
      });

      navigate("/dashboard");
    } catch (err) {
      console.error("CREATE ERROR:", err);
      setError("Failed to create post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-container">
      <form
        onSubmit={handleSubmit}
        className="create-post-form"
      >
        <h2>Create New Blog Post</h2>

        <label>Post Title</label>
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          required
        />

        <label>Post Content</label>
        <textarea
          placeholder="Write your blog post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="8"
          disabled={loading}
          required
        />

        {error && (
          <p className="error-message">{error}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Publishing..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
