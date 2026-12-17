import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';

import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { MediaImage } from '@/components/media/media-image';
import { ROUTES } from '@/constants/routes';
import type { PublicBlogPostSummary } from '@/features/public/types/public.types';
import { resolveMediaUrl } from '@/lib/media-url';
import { formatDate } from '@/utils/date';
import { cn } from '@/lib/utils';

interface BlogCardProps {
  post: PublicBlogPostSummary;
  className?: string;
}

export function BlogCard({ post, className }: BlogCardProps) {
  const image = resolveMediaUrl(post.featuredImage);

  return (
    <Tilt3DCard className={cn('overflow-hidden', className)}>
      <article className="h-full">
        <Link href={ROUTES.blogPost(post.slug)} className="block h-full">
          {image ? (
            <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted/40">
              <MediaImage
                src={image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ) : null}

          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
              <span>{post.category?.name ?? 'Article'}</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                {post.readingTimeMinutes} min
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium tracking-tight text-foreground">{post.title}</h3>
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                strokeWidth={1.5}
              />
            </div>

            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {post.publishedAt ? (
                <span className="font-mono text-xs text-muted-foreground">
                  {formatDate(post.publishedAt)}
                </span>
              ) : null}
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </Link>
      </article>
    </Tilt3DCard>
  );
}
