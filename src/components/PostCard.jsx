
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { deletePost } from "../services/postService";
import CommentSection from "./CommentSection";

function PostCard({ post, onDelete }) {
  const { currentUser } = useAuth();

  const isOwner = currentUser?.uid === post.authorId;

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await deletePost(post.id);
      onDelete(post.id);
    } catch (error) {
      console.error("DELETE ERROR:", error);
      alert("Failed to delete post.");
    }
  };

  return (
    <article className="post-card">
      <h3>{post.title}</h3>

      <p>{post.content}</p>

      <small>
        Written by: {post.author || "Unknown author"}
      </small>

      {isOwner && (
        <div className="post-actions">
          <Link to={`/edit-post/${post.id}`}>
            <button>Edit</button>
          </Link>

          <button onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}

      <CommentSection postId={post.id} />
    </article>
  );
}

export default PostCard;
