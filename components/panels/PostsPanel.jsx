import PostCard from "../shared/PostCard";
import SectionTitle from "../shared/SectionTitle";

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "16px",
    width: "100%",
  },
};

export default function PostsPanel({ posts = [] }) {
  return (
    <div style={{ width: "100%" }}>
      <SectionTitle title="Posts" />

      {posts.length === 0 ? (
        <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>No posts found.</p>
      ) : (
        <div style={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
