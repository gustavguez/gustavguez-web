'use client';
import { useState } from 'react';
import PostRow from './PostRow';
import type { Post } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';

type Lite = Omit<Post, 'body'>;

export default function TagFilter({ posts, loc }: { posts: Lite[]; loc: Locale }) {
  const d = t(loc).blog;
  const [tag, setTag] = useState('');
  const tags = [...new Set(posts.map((p) => p.tag))];
  return (
    <>
      {tags.length > 1 && (
        <div className="tagbar" role="group" aria-label={d.filter}>
          {['', ...tags].map((x) => (
            <button key={x || 'all'} className="chip" type="button" aria-pressed={tag === x} onClick={() => setTag(x)}>{x || d.all}</button>
          ))}
        </div>
      )}
      <div className="post-list">
        {posts.length
          ? posts.filter((p) => !tag || p.tag === tag).map((p) => <PostRow key={p.slug} post={p} loc={loc} />)
          : <div className="box"><p style={{ color: 'var(--muted)' }}>{d.empty}</p></div>}
      </div>
    </>
  );
}
