import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { MediaImage } from '@/components/media/media-image';
import { JsonLd } from '@/components/seo/json-ld';
import { ROUTES } from '@/constants/routes';
import { ContentRenderer } from '@/features/public/components/content-renderer';
import { resolveMediaUrl } from '@/lib/media-url';
import { publicApi } from '@/lib/public-api';
import { buildBlogPostingSchema, buildBreadcrumbSchema } from '@/lib/seo/json-ld';
import { buildMetadata } from '@/lib/seo/metadata';
import { getSeoSiteConfig } from '@/lib/seo/site-config';
import { formatDate } from '@/utils/date';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSeoSiteConfig();

  try {
    const post = await publicApi.getBlogPost(slug);
    return buildMetadata(
      {
        title: post.seoTitle ?? post.title,
        description: post.seoDescription ?? post.excerpt,
        path: ROUTES.blogPost(slug),
        image: post.featuredImage,
        type: 'article',
        publishedTime: post.publishedAt ?? undefined,
        modifiedTime: post.updatedAt ?? post.publishedAt ?? undefined,
        authors: post.author ? [post.author.name] : undefined,
        keywords: post.tags.map((tag) => tag.name),
      },
      site
    );
  } catch {
    return buildMetadata(
      { title: 'Post not found', description: site.description, path: ROUTES.blog, noIndex: true },
      site
    );
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const site = await getSeoSiteConfig();

  let post;
  try {
    post = await publicApi.getBlogPost(slug);
  } catch {
    notFound();
  }

  const featuredImage = resolveMediaUrl(post.featuredImage);

  return (
    <article>
      <JsonLd
        data={[
          buildBlogPostingSchema(post, site),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'Blog', path: ROUTES.blog },
            { name: post.title, path: ROUTES.blogPost(post.slug) },
          ]),
        ]}
      />

      <section className="border-b border-border/70">
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
          <SpatialReveal>
            <Link
              href={ROUTES.blog}
              className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              All articles
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
              {post.category ? <span className="text-accent">{post.category.name}</span> : null}
              {post.publishedAt ? <span>{formatDate(post.publishedAt)}</span> : null}
              <span className="tabular-nums">{post.readingTimeMinutes} min read</span>
            </div>

            <h1 className="text-3xl font-medium leading-[1.12] tracking-tight text-foreground sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {post.excerpt}
            </p>
            {post.author ? (
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                By {post.author.name}
              </p>
            ) : null}
            {post.tags.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="rounded-md border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            ) : null}
          </SpatialReveal>
        </div>
      </section>

      {featuredImage ? (
        <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
          <div className="glass-panel relative aspect-[16/9] overflow-hidden rounded-2xl">
            <MediaImage src={featuredImage} alt={post.title} fill className="object-cover" priority />
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="glass-panel rounded-2xl p-6 sm:p-10">
          <ContentRenderer
            content={post.content}
            contentFormat={post.contentFormat}
            className="text-base text-muted-foreground"
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 text-center sm:px-6">
        <Link
          href={ROUTES.blog}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to blog
        </Link>
      </section>
    </article>
  );
}
