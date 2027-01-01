import { PRODUCTS, PRODUCTS_PATH, productPath, type Product } from "../data/products";
import type { RouteMeta } from "../seo/routes";
import { IconArrowLeft } from "../components/ui";
import { PageShell } from "./PageShell";
import { ProductLinks, ProductLogo, ProductShot } from "./productParts";
import "./products.css";

/** One product. Sections without confirmed details are left out. */
export function ProductPage({ route, product: p }: { route: RouteMeta; product: Product }) {
  const related = PRODUCTS.filter((x) => x.id !== p.id);
  return (
    <PageShell route={route} current="products">
      <header className={`container product-hero product--${p.tone}`}>
        <div className="product-hero__text">
          <div className="product-hero__name">
            <ProductLogo product={p} size={88} eager />
            <h1>{p.name}</h1>
          </div>
          <p className="product-hero__tagline">{p.tagline}</p>
          <p className="lead">{p.shortDescription}</p>
          <ProductLinks product={p} />
        </div>
        {p.coverImage && <ProductShot shot={p.coverImage} eager sizes="(min-width: 1280px) 1180px, 92vw" />}
      </header>

      <section className="page-section container split" aria-labelledby="about-title">
        <h2 id="about-title" className="page-section__title" data-reveal>What {p.name} is</h2>
        <div>
          <div className="prose" data-reveal>{p.fullDescription.map((t) => <p key={t}>{t}</p>)}</div>
          <dl className="product-facts" data-reveal>
            <div><dt>Category</dt><dd>{p.category}</dd></div>
            {p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
            {p.access && <div><dt>Who can sign in</dt><dd>{p.access}</dd></div>}
            {p.websiteUrl && <div><dt>Official address</dt><dd>{new URL(p.websiteUrl).host}</dd></div>}
          </dl>
        </div>
      </section>

      <section className="page-section container" aria-labelledby="features-title">
        <h2 id="features-title" className="page-section__title" data-reveal>What you can do with it</h2>
        <dl className="value-list">
          {p.features.map((f) => <div key={f.title} data-reveal><dt>{f.title}</dt><dd>{f.text}</dd></div>)}
        </dl>
      </section>

      {p.screenshots && (
        <section className="page-section container" aria-labelledby="screens-title">
          <h2 id="screens-title" className="page-section__title" data-reveal>A look inside</h2>
          <ul className="product-gallery">
            {p.screenshots.map((s) => <li key={s.image} data-reveal><ProductShot shot={s} sizes="(min-width: 900px) 600px, 92vw" /></li>)}
          </ul>
          {p.screenshotNote && <p className="product-note">{p.screenshotNote}</p>}
        </section>
      )}

      <section className="page-section container split" aria-labelledby="people-title">
        <h2 id="people-title" className="page-section__title" data-reveal>Who it is for</h2>
        <dl className="product-people">
          {p.useCases.map((u) => <div key={u.title} data-reveal><dt>{u.title}</dt><dd>{u.text}</dd></div>)}
        </dl>
      </section>

      <section className="page-cta container" aria-labelledby="related-title">
        <h2 id="related-title" className="page-section__title" data-reveal>More products by SINC</h2>
        <ul className="product-related">
          {related.map((x) => (
            <li key={x.id} data-reveal>
              <a href={productPath(x)}>
                <ProductLogo product={x} size={56} />
                <span><strong>{x.name}</strong><span>{x.category}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-ghost" href={PRODUCTS_PATH}><IconArrowLeft /> Back to all products</a>
      </section>
    </PageShell>
  );
}
