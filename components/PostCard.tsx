import Link from 'next/link';
import type { Post } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export default function PostCard({ post, loc }: { post: Post; loc: Locale }) {
  const d = t(loc).blog;
  return (
    <Link className="post-card" href={lp(loc, `/blog/${post.slug}/`)}>
      <span className="pc-meta">
        {post.example && <span className="badge b-soon">{d.example}</span>}
        <span>{post.tag}</span>{post.readingTime && <span>{post.readingTime}</span>}
      </span>
      <h3>{post.title}</h3><p>{post.description}</p><span className="go">{d.read}</span>
    </Link>
  );
}
