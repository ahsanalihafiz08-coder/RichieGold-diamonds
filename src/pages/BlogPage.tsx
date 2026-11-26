import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export const BlogPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { tr } = useStore();

  // Article Detail View
  if (slug) {
    const article =
      BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
    const related = article.relatedSlugs
      .map((s) => BLOG_ARTICLES.find((a) => a.slug === s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));

    return (
      <div className="bg-[#FAF6F0] min-h-screen">
        <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#241914]">{tr('Home')}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog" className="hover:text-[#241914]">{tr('Editorial Journal')}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#241914] font-medium">{article.title}</span>
          </div>
        </div>

        <article className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[#635143]">
              {article.category} · {article.dateLabel} · {article.readTime}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#241914] leading-tight text-balance">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#635143] leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="aspect-video rounded-2xl bg-[#EFE6D8] border border-[#DDD0BE] overflow-hidden">
            <ResilientImage
              src={article.image}
              alt={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5 text-base text-[#241914]/90 leading-[1.8]">
            {article.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#DDD0BE] flex items-center justify-between">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#241914] hover:text-[#635143]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{tr('Back to Journal')}</span>
            </Link>
            <Link
              to="/collections/all"
              className="text-xs uppercase tracking-[0.14em] text-[#241914] underline underline-offset-4 hover:text-[#635143]"
            >
              {tr('Explore Collections')}
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        <section className="bg-[#F3ECE1] border-t border-[#DDD0BE] py-14">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <h2 className="font-serif text-3xl text-[#241914]">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group bg-[#FAF6F0] border border-[#DDD0BE] rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-center hover:border-[#241914] active:scale-[0.985] transition-all"
                >
                  <div className="w-full sm:w-40 aspect-[4/3] rounded-xl bg-[#EFE6D8] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#635143]">
                      {rel.dateLabel}
                    </p>
                    <h3 className="font-serif text-xl text-[#241914]">{rel.title}</h3>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] text-[#241914] underline underline-offset-4 pt-1">
                      {tr('Read More')} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Blog Index View
  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      <div className="border-b border-[#DDD0BE] bg-[#F3ECE1]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-[#635143] flex items-center gap-2">
          <Link to="/" className="hover:text-[#241914]">{tr('Home')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#241914] font-medium">{tr('Stories, Knowledge & Inspiration')}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#635143]">
            RichieGold&amp;Diamonds {tr('Editorial Journal')}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#241914]">
            {tr('Stories, Knowledge & Inspiration')}
          </h1>
          <p className="text-base text-[#635143] leading-relaxed">
            Guides on diamond cuts, natural and lab-grown origins, precious metals, and care for heirloom fine jewellery.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-[#F6F0E6] border border-[#DDD0BE] rounded-2xl flex flex-col justify-between overflow-hidden transition-all hover:border-[#241914] active:scale-[0.99]"
            >
              <div>
                <Link to={`/blog/${article.slug}`} className="block aspect-[4/3] bg-[#EFE6D8] overflow-hidden">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-2.5 sm:p-4 space-y-1 sm:space-y-1.5">
                  <p className="text-[10px] sm:text-xs text-[#635143] truncate">
                    {article.dateLabel} · {article.readTime}
                  </p>
                  <h2 className="font-serif text-sm sm:text-xl text-[#241914] leading-snug line-clamp-2">
                    <Link to={`/blog/${article.slug}`} className="hover:text-[#635143]">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#635143] leading-snug line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-2.5 sm:px-4 pb-3 sm:pb-4 pt-0.5">
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#241914] underline underline-offset-4 hover:text-[#635143] whitespace-nowrap"
                >
                  <span>{tr('Read More')}</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
