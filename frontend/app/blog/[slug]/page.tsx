import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, Eye } from 'lucide-react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

async function fetchBlogPost(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const response = await fetchBlogPost(slug);
  const post = response?.data;

  if (!post) {
    return {
      title: 'Article Not Found | Twina Safaris Blog',
    };
  }

  return {
    title: `${post.meta_title || post.title} | Twina Safaris Blog`,
    description: post.meta_description || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.featured_image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200'],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const response = await fetchBlogPost(slug);
  const post = response?.data;

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-mono">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog Articles
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-4 text-xs text-stone-400">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            {new Date(post.published_at || post.created_at).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-amber-500" />
            {post.views_count || 1} Views
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-stone-300 text-lg font-light leading-relaxed border-l-2 border-amber-500 pl-4">
            {post.excerpt}
          </p>
        )}
      </div>

      {post.featured_image && (
        <div className="rounded-2xl overflow-hidden border border-stone-800">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full max-h-[500px] object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-invert max-w-none text-stone-300 space-y-4 text-sm sm:text-base leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
}
