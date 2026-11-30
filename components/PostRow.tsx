import Link from 'next/link';
import { formatDate } from '@/lib/format';
import type { Post } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export default function PostRow({ post, loc, showTag = true }: { post: Omit<Post, 'body'>; loc: Locale; showTag?: boolean }) {
  return (
    <Link className="post-row" href={lp(loc, `/blog/${post.slug}/`)}>
      <span className="pr-date">{formatDate(post.date, loc)}</span>
      <span style={{ display: 'grid', gap: 6, minWidth: 0 }}>
        <span className="pc-meta">
          {post.example && <span className="badge b-soon">{t(loc).blog.example}</span>}
          {showTag && <span>{post.tag}</span>}
          {post.readingTime && <span>{post.readingTime}</span>}
        </span>
        <h3>{post.title}</h3><p>{post.description}</p>
      </span>
      <span className="go">→</span>
    </Link>
  );
}
