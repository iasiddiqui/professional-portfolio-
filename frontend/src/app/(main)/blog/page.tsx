import type { Metadata } from 'next';

import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { JsonLd } from '@/components/seo/json-ld';
import { BlogCard } from '@/features/public/components/blog-card';
import { PageHero } from '@/features/public/components/page-hero';
import { ROUTES } from '@/constants/routes';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';
import { publicApi } from '@/lib/public-api';

const description =
  'Engineering notes on REST & GraphQL API integrations, FastAPI microservices, PostgreSQL reliability, and applied AI.';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(ROUTES.blog, 'Blog', description);
}

export default async function BlogPage() {
  const result = await publicApi.listBlogPosts({ limit: 24 }).catch(() => null);
  const posts = result?.items ?? [];

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema('Blog', description, ROUTES.blog),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'Blog', path: ROUTES.blog },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Engineering writing"
        title="Notes from shipping in production"
        description="Deep dives on multi-API synchronization, FastAPI automation, PostgreSQL data consistency, and applied AI."
      />

      <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:pb-24">
        {posts.length > 0 ? (
          <SpatialStagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <SpatialStaggerItem key={post.id}>
                <BlogCard post={post} />
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
        ) : (
          <div className="surface-card rounded-2xl p-10 text-center text-sm text-muted-foreground">
            Published engineering articles will appear here once live in the CMS.
          </div>
        )}
      </section>
    </>
  );
}
