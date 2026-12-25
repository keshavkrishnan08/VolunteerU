import { AppChallengePost } from '../../../components/screens/Blog.jsx';
import { CAC_POST } from '../../../lib/posts.js';

const image = { url: '/og.jpg', width: 1200, height: 630, alt: 'Volunteers handing out water at a food drive' };

export const metadata = {
  title: `${CAC_POST.title}, VolunteerU`,
  description: CAC_POST.summary,
  alternates: { canonical: CAC_POST.href },
  openGraph: {
    title: CAC_POST.title,
    description: CAC_POST.summary,
    type: 'article',
    publishedTime: CAC_POST.date,
    url: CAC_POST.href,
    siteName: 'VolunteerU',
    images: [image],
  },
  twitter: { card: 'summary_large_image', title: CAC_POST.title, description: CAC_POST.summary, images: [image.url] },
};

export default function Page() {
  return <AppChallengePost />;
}
