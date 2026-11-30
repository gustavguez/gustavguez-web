import About from '@/components/About';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import JsonLd from '@/components/JsonLd';
import { personJsonLd } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export default function AboutView({ loc }: { loc: Locale }) {
  return <><JsonLd data={personJsonLd(loc)} /><About loc={loc} page /><Experience loc={loc} /><Certifications loc={loc} variant="band" /></>;
}
