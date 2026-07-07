'use client'
import { useState, useEffect } from 'react';
import { fetchPosts, Post } from '@/lib/fetchPosts';
import { useSavedPosts } from '@/hooks/useSavedPosts'
import PostCard from '../shared/PostCard';
import SectionTitle from '../shared/SectionTitle';
import { Loader2, Inbox } from 'lucide-react';

const TABS = [
  { key: 'all', label: 'All Posts' },
  { key: 'saved', label: 'My Posts' },
];

export default function PostsPanel() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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
    <div className="w-full">
      <SectionTitle title="Posts" />

      {/* Tab bar */}
      <div className="flex gap-1 mb-6 border-b border-slate-200 dark:border-slate-700 pb-0">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-1.5 px-4.5 py-2.5 text-sm cursor-pointer rounded-none transition-colors border-none border-b-2 -mb-px ${
              activeTab === tab.key
                ? 'font-semibold text-sky-500 border-sky-500 bg-transparent'
                : 'font-medium text-slate-500 dark:text-slate-400 border-transparent bg-transparent hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
            {tab.key === 'saved' && savedPosts.length > 0 && (
              <span className="text-[11px] font-semibold text-white bg-sky-500 rounded-full px-2 py-0.5 leading-relaxed">
                {savedPosts.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      {(loading || (activeTab === 'saved' && savedLoading)) && (
        <div className="flex flex-col items-center justify-center py-15 px-5 gap-3">
          <Loader2 size={28} className="animate-spin text-sky-500" />
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-xs m-0">
            Loading posts…
          </p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-15 px-5 gap-3">
          <p className="text-red-500 text-sm">Failed to load posts: {error}</p>
        </div>
      )}

      {!loading && !error && !(activeTab === 'saved' && savedLoading) && displayedPosts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-15 px-5 gap-3">
          <Inbox size={40} className="text-slate-300 dark:text-slate-600" />
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-xs m-0">
            {activeTab === 'saved'
              ? "You haven't saved any posts yet. Browse All Posts and hit Save."
              : 'No posts found.'}
          </p>
        </div>
      )}

      {!loading && !error && !(activeTab === 'saved' && savedLoading) && displayedPosts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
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