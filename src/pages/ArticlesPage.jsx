import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/sections/Hero';
import CtaBand from '../components/sections/CtaBand';
import SectionHead from '../components/common/SectionHead';
import { ARTICLES, formatArticleDate } from '../data/articles';
import './articles.css';

export default function ArticlesPage() {
  return (
    <>
      <Hero
        eyebrow="Insights"
        title="Freight notes for importers"
        lede="Short, practical notes on moving cargo out of China: delivery terms, transit options, documentation and the questions that come up before a shipment is booked."
      />
      <section className="band">
        <div className="container">
          <SectionHead eyebrow="Latest" title="All notes" as="h2" />
          <div className="insight-grid" style={{ marginTop: 'var(--s-xl)' }}>
            {ARTICLES.map((article) => (
              <article className="insight-card" key={article.slug}>
                <p className="insight-card__meta">
                  {formatArticleDate(article.date)} · {article.readingMinutes} min read
                </p>
                <h3 className="insight-card__title">
                  <Link to={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="insight-card__desc">{article.description}</p>
                <Link className="insight-card__more" to={`/articles/${article.slug}`}>
                  Read the note <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Have a shipment that needs pricing?" lede="Send the pickup address, the destination and the cargo details — we answer with a routing and a price." />
    </>
  );
}
