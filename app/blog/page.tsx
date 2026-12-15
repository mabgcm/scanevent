import type { Metadata } from 'next';
import './blog.css';

export const metadata: Metadata = {
  title: 'Blog — ScanEvent',
  description:
    'Notes for Toronto event organizers and hosts: how people discover events online, and how to fill the room.',
};

const posts = [
  {
    slug: 'how-toronto-event-organizers-get-found-online',
    title: 'How Toronto Event Organizers Get Found Online: A Practical Guide to Filling the Room',
    excerpt:
      'Most people find their next night out through Google, Instagram or an AI assistant. Here is how organizers make an event easy to discover — and easy to book.',
    date: 'December 15, 2026',
  },
];

export default function BlogIndexPage() {
  return (
    <main className="blog-shell">
      <div className="blog-topbar">
        <a href="/" className="blog-brand">ScanEvent</a>
        <a href="/">Back to events</a>
      </div>
      <p className="blog-kicker">The ScanEvent Blog</p>
      <h1>Notes for people who host the night</h1>
      <p className="blog-lede">
        Practical writing for Toronto organizers and hosts — on discovery, ticketing and running a
        door that moves.
      </p>
      {posts.map((post) => (
        <a key={post.slug} className="blog-card" href={`/blog/${post.slug}`}>
          <p className="blog-kicker">{post.date}</p>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </a>
      ))}
    </main>
  );
}
