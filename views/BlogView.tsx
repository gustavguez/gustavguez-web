import TagFilter from '@/components/TagFilter';
import { getPosts } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';

export default function BlogView({ loc }: { loc: Locale }) {
  const d = t(loc).blog;
  const posts = getPosts(loc).map(({ body, ...p }) => p);
  return (
    <section style={{ paddingTop: 'clamp(40px,5vw,72px)' }}><div className="wrap">
      <div className="sec-head"><span className="eyebrow">Blog</span><h1 className="h2">{d.h}</h1>
        <p className="lede">{d.lede}</p></div>
      <TagFilter posts={posts} loc={loc} />
    </div></section>
  );
}
