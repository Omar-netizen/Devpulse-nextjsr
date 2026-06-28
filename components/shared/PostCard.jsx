import { Bookmark, BookmarkCheck } from 'lucide-react';

export default function PostCard({ post, saved, saving, onSave }) {
  return (
    <div style={styles.card}>
      {/* User ID badge */}
      <span style={styles.badge}>User {post.userId}</span>

      {/* Title */}
      <h3 style={styles.title}>{post.title}</h3>

      {/* Body */}
      <p style={styles.body}>{post.body}</p>

      {/* Save button */}
      <button
        onClick={() => !saved && !saving && onSave(post)}
        disabled={saved || saving}
        style={saved ? styles.savedBtn : styles.saveBtn}
        title={saved ? 'Already saved' : 'Save this post'}
      >
        {saved ? (
          <>
            <BookmarkCheck size={15} style={{ marginRight: 6 }} />
            Saved
          </>
        ) : saving ? (
          'Saving…'
        ) : (
          <>
            <Bookmark size={15} style={{ marginRight: 6 }} />
            Save
          </>
        )}
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
    transition: 'box-shadow 0.2s ease',
  },
  badge: {
    display: 'inline-block',
    width: 'fit-content',
    fontSize: '11px',
    fontWeight: 600,
    color: '#3b82f6',
    background: 'rgba(59, 130, 246, 0.12)',
    border: '1px solid rgba(59, 130, 246, 0.25)',
    borderRadius: '20px',
    padding: '2px 10px',
    letterSpacing: '0.02em',
  },
  title: {
    margin: 0,
    fontSize: '14px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    lineHeight: 1.5,
    // Capitalize first letter of title
    textTransform: 'capitalize',
  },
  body: {
    margin: 0,
    fontSize: '13px',
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    flexGrow: 1,
  },
  saveBtn: {
    marginTop: '4px',
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    padding: '7px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#ffffff',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.15s ease',
  },
  savedBtn: {
    marginTop: '4px',
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    padding: '7px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#16a34a',
    background: 'rgba(16, 185, 129, 0.15)',
    border: '1px solid rgba(74, 222, 128, 0.35)',
    borderRadius: '8px',
    cursor: 'default',
  },
};