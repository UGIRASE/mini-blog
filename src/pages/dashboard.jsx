
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { getPosts } from "../services/postService";
import PostCard from "../components/PostCard";

function Dashboard() {
  const { currentUser } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      console.error("LOAD POSTS ERROR:", err);
      setError("Failed to load blog posts: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleDelete = (postId) => {
    setPosts((previousPosts) =>
      previousPosts.filter((post) => post.id !== postId)
    );
  };

  return (
    <main className="dashboard-container">
      <h2>Welcome to Mini Blog</h2>

      <p>
        Welcome, {currentUser?.displayName || currentUser?.email}
      </p>

      <Link to="/create-post">
        <button>Create New Post +</button>
      </Link>

      <h3>Latest Blog Posts</h3>

      {loading && <p>Loading posts...</p>}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p>No posts available. Create your first post!</p>
      )}

      {!loading && !error && (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={handleDelete}
              onRefresh={loadPosts}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Dashboard;
