import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import NotFoundPage from './NotFoundPage';
import { ARTICLES, getArticle, formatArticleDate } from '../data/articles';
import './articles.css';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);

  if (!article) return <NotFoundPage />;

  const others = ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <Hero
        eyebrow={article.tag}
        title={article.title}
        lede={article.description}
        breadcrumb={[{ label: 'Insights', to: '/articles' }]}
        current={article.title}
      />
      <section className="band">
        <div className="container" style={{ maxWidth: 780 }}>
          <p className="article-meta">
            {formatArticleDate(article.date)} · {article.readingMinutes} min read
            {article.updated && article.updated !== article.date
              ? ` · Updated ${formatArticleDate(article.updated)}`
              : ''}
          </p>
          <div className="article-prose" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
      </section>

      {others.length ? (
        <section className="band band--muted">
          <div className="container">
            <SectionHead eyebrow="Keep reading" title="More notes" as="h2" />
            <div className="insight-grid" style={{ marginTop: 'var(--s-xl)' }}>
              {others.map((item) => (
                <article className="insight-card" key={item.slug}>
                  <p className="insight-card__meta">
                    {formatArticleDate(item.date)} · {item.readingMinutes} min read
                  </p>
                  <h3 className="insight-card__title">
                    <Link to={`/articles/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link className="insight-card__more" to={`/articles/${item.slug}`}>
                    Read the note <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand title="Tell us what you are shipping" lede="Pickup address, destination and cargo details are enough for a first price." />
    </>
  );
}
