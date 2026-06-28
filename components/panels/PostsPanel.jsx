'use client'
import { useState, useEffect } from 'react';
import { fetchPosts } from '@/lib/fetchPosts';
import { useSavedPosts } from '@/hooks/useSavedPosts'
import PostCard from '../shared/PostCard';
import SectionTitle from '../shared/SectionTitle';
import { Loader2, Inbox } from 'lucide-react';

const TABS = [
  { key: 'all', label: 'All Posts' },
  { key: 'saved', label: 'My Posts' },
];

export default function PostsPanel() {
  const [activeTab, setActiveTab] = useState('all');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { savedPosts, savePost, isSaved, loading: savedLoading, savingId } = useSavedPosts();

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const displayedPosts =
    activeTab === 'all'
      ? posts
      : savedPosts.map((sp) => ({ id: sp.postId, title: sp.title, body: sp.body, userId: sp.userId }));

  return (
    <div style={{ width: '100%' }}>
      <SectionTitle title="Posts" />

      {/* Tab bar */}
      <div style={styles.tabBar}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={activeTab === tab.key ? styles.tabActive : styles.tab}
          >
            {tab.label}
            {tab.key === 'saved' && savedPosts.length > 0 && (
              <span style={styles.badge}>{savedPosts.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      {(loading || (activeTab === 'saved' && savedLoading)) && (
        <div style={styles.centered}>
          <Loader2 size={28} style={{ animation: 'spin 1s linear infinite', color: '#3b82f6' }} />
          <p style={styles.hint}>Loading posts…</p>
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {error && (
        <div style={styles.centered}>
          <p style={{ color: '#ef4444', fontSize: '14px' }}>Failed to load posts: {error}</p>
        </div>
      )}

      {!loading && !error && !(activeTab === 'saved' && savedLoading) && displayedPosts.length === 0 && (
        <div style={styles.centered}>
          <Inbox size={40} color="#cbd5e1" />
          <p style={styles.hint}>
            {activeTab === 'saved'
              ? "You haven't saved any posts yet. Browse All Posts and hit Save."
              : 'No posts found.'}
          </p>
        </div>
      )}

      {!loading && !error && !(activeTab === 'saved' && savedLoading) && displayedPosts.length > 0 && (
        <div style={styles.grid}>
          {displayedPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              saved={isSaved(post.id)}
              saving={savingId === post.id}
              onSave={savePost}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  tabBar: {
    display: 'flex',
    gap: '4px',
    marginBottom: '24px',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0',
  },
  tab: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 18px',
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    marginBottom: '-1px',
    cursor: 'pointer',
    borderRadius: '0',
    transition: 'color 0.15s',
  },
  tabActive: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 18px',
    fontSize: '14px',
    fontWeight: 600,
    color: '#3b82f6',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid #3b82f6',
    marginBottom: '-1px',
    cursor: 'pointer',
    borderRadius: '0',
  },
  badge: {
    fontSize: '11px',
    fontWeight: 600,
    color: '#ffffff',
    background: '#3b82f6',
    borderRadius: '20px',
    padding: '1px 7px',
    lineHeight: '1.6',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px',
    width: '100%',
  },
  centered: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
    gap: '12px',
  },
  hint: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    maxWidth: '320px',
    margin: 0,
  },
};