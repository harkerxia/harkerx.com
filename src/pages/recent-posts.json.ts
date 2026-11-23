import {
  getPosts,
  getArticleVersions,
  postIdentity,
  postLocale,
  contentPath,
} from '../lib/content';
import { postThumbnail } from '../lib/article-ui';
import { absolute, termPath } from '../lib/site';

// Count source articles once; each README chooses a published language version.
export async function GET() {
  const posts = (await getPosts()).filter((post) => !post.data.draft).slice(0, 2);
  const versions = (await getArticleVersions()).filter((post) => !post.data.draft);
  return Response.json(posts.map((post) => {
    const cover = postThumbnail(post.data.cover);
    return {
      title: post.data.title,
      url: absolute(contentPath(post)),
      cover: cover ? absolute(cover) : null,
      date: post.data.date.toISOString().slice(0, 10),
      categories: post.data.categories.map((name) => ({
        name,
        url: absolute(termPath('categories', name)),
      })),
      versions: Object.fromEntries(versions
        .filter((version) => postIdentity(version) === post.id)
        .map((version) => [postLocale(version), {
          title: version.data.title,
          url: absolute(contentPath(version)),
          locale: postLocale(version),
        }])),
    };
  }));
}
