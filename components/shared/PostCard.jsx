export default function PostCard({ post }) {
  return (
    <div style={styles.card}>
      <span style={styles.badge}>User {post.userId}</span>
      <h3 style={styles.title}>{post.title}</h3>
      <p style={styles.body}>{post.body}</p>
    </div>
  );
}

const styles = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)",
  },
  badge: {
    display: "inline-block",
    width: "fit-content",
    fontSize: "11px",
    fontWeight: 600,
    color: "#3b82f6",
    background: "rgba(59, 130, 246, 0.12)",
    border: "1px solid rgba(59, 130, 246, 0.25)",
    borderRadius: "20px",
    padding: "2px 10px",
    letterSpacing: "0.02em",
  },
  title: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 600,
    color: "var(--text-primary)",
    lineHeight: 1.5,
    textTransform: "capitalize",
  },
  body: {
    margin: 0,
    fontSize: "13px",
    color: "var(--text-secondary)",
    lineHeight: 1.65,
    flexGrow: 1,
  },
};
