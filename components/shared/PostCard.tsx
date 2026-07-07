import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Post } from '@/lib/fetchPosts';

export interface PostCardProps {
  post: Post;
  saved: boolean;
  saving: boolean;
  onSave: (post: Post) => void;
}

export default function PostCard({ post, saved, saving, onSave }: PostCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 flex flex-col gap-2.5 shadow-sm hover:shadow-md transition-shadow">
      {/* User ID badge */}
      <span className="inline-block w-fit text-[11px] font-semibold text-sky-500 bg-sky-500/10 border border-sky-500/25 rounded-full px-2.5 py-0.5 tracking-wider">
        User {post.userId}
      </span>

      {/* Title */}
      <h3 className="m-0 text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug capitalize">
        {post.title}
      </h3>

      {/* Body */}
      <p className="m-0 text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed grow">
        {post.body}
      </p>

      {/* Save button */}
      <button
        onClick={() => !saved && !saving && onSave(post)}
        disabled={saved || saving}
        className={`mt-1 self-start inline-flex items-center px-4 py-1.5 text-[13px] font-medium rounded-lg transition-colors ${
          saved
            ? 'text-green-600 dark:text-green-400 bg-green-500/15 border border-green-400/35 cursor-default'
            : 'text-white bg-sky-500 hover:bg-sky-600 border-none cursor-pointer'
        }`}
        title={saved ? 'Already saved' : 'Save this post'}
      >
        {saved ? (
          <>
            <BookmarkCheck size={15} className="mr-1.5" />
            Saved
          </>
        ) : saving ? (
          'Saving…'
        ) : (
          <>
            <Bookmark size={15} className="mr-1.5" />
            Save
          </>
        )}
      </button>
    </div>
  );
}