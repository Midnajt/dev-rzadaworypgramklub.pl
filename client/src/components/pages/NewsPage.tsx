import { useTranslation } from "react-i18next";
import { Reveal } from "@/components/motion/Reveal";
import { HashLink } from "@/components/layout/HashLink";
import { PageFrame } from "@/components/layout/PageBanner";
import { newsPostAnchor } from "@/content/news";
import { formatDate } from "@/lib/format-date";
import { useHashView } from "@/lib/hash-view";
import { useSiteContent } from "@/lib/SiteContentProvider";
import { NotFoundPage } from "./NotFoundPage";

export function NewsPage() {
  const { t } = useTranslation();
  const { view } = useHashView();
  const { posts, findPost, status } = useSiteContent();

  if (view.slug) {
    if (status === "loading") {
      return (
        <PageFrame>
          <section className="page-hero">
            <div className="container">
              <p className="content-status">{t("content.loading")}</p>
            </div>
          </section>
        </PageFrame>
      );
    }
    const post = findPost(view.slug);
    if (!post) return <NotFoundPage />;

    return (
      <PageFrame>
        <article className="page-hero">
          <Reveal className="container prose">
            <p className="section__eyebrow">{t("news.eyebrow")}</p>
            <p className="news-date">{formatDate(post.date)}</p>
            <h1 id={newsPostAnchor}>{post.title}</h1>
            {post.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {post.attachment ? (
              <p>
                <a href={post.attachment.href} rel="noopener noreferrer" target="_blank">
                  {post.attachment.label}
                </a>
              </p>
            ) : null}
            <p>
              <HashLink to="#/aktualnosci">{t("news.back")}</HashLink>
            </p>
          </Reveal>
        </article>
      </PageFrame>
    );
  }

  const message =
    status === "loading"
      ? t("content.loading")
      : status === "error"
        ? t("content.loadError")
        : posts.length === 0
          ? t("news.empty")
          : null;

  return (
    <PageFrame>
      <section className="page-hero">
        <Reveal className="container">
          <p className="section__eyebrow">{t("news.eyebrow")}</p>
          <h1>{t("news.title")}</h1>
          <p>{t("news.lead")}</p>
        </Reveal>
      </section>
      <section className="section">
        <div className="container">
          {message ? <p className="content-status">{message}</p> : null}
          {posts.length > 0 ? (
            <ul className="news-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <HashLink to={`#/aktualnosci/${post.slug}`} className="news-card">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <strong>{post.title}</strong>
                    <span>{post.excerpt}</span>
                  </HashLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </PageFrame>
  );
}
