import { getPosts, taxonomy } from '../../lib/content';
import { rss } from '../../lib/feeds';
import { config } from '../../lib/site';
export async function getStaticPaths() {
  const posts = await getPosts();
  const paths = [
    {
      params: { feed: 'posts' },
      props: { posts, title: 'Posts', sitePath: '/archives/' },
    },
    ...(['categories', 'tags', 'series'] as const).flatMap((kind) =>
      taxonomy(posts, kind).length
        ? [
            { params: { feed: kind }, props: { posts, title: kind, sitePath: `/${kind}/` } },
            ...taxonomy(posts, kind).map((g) => ({
              params: { feed: decodeURI(g.path).replace(/^\/|\/$/g, '') },
              props: { posts: g.posts, title: g.name, sitePath: g.path },
            })),
          ]
        : [],
    ),
  ];
  return paths.map(({ params, props }) => ({
    params,
    props: {
      ...props,
      title: props.title === config.title ? config.title : `${config.title} — ${props.title}`,
      feedPath: `/${params.feed}/index.xml`,
    },
  }));
}
export async function GET({
  props,
}: {
  props: {
    posts: Awaited<ReturnType<typeof getPosts>>;
    title: string;
    sitePath?: string;
    feedPath: string;
  };
}) {
  return new Response(
    await rss(props.posts, props),
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
}
