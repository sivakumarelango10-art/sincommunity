import { SITE } from "../config/site";
import { PRODUCTS, productPath, type Product } from "../data/products";
import type { RouteMeta } from "../seo/routes";
import { PageHero, PageShell } from "./PageShell";
import { ProductLinks, ProductLogo, ProductShot } from "./productParts";
import "./products.css";

/** The official directory of SINC's products. Everything shown comes from src/data/products.ts. */
export function ProductsPage({ route }: { route: RouteMeta }) {
  return (
    <PageShell route={route} current="products">
      <PageHero
        eyebrow="Official product directory"
        title="Our Products"
        lede="Discover the products built by SINC. From community experiences to collaboration and learning, explore the digital solutions we’re creating."
      />
      <section className="container product-intro" aria-labelledby="directory-title">
        <h2 id="directory-title" className="page-section__title" data-reveal>The official list of SINC products</h2>
        <p className="lead" data-reveal>
          {SITE.name}, the {SITE.fullName}, makes every product on this page. The links go to each product’s own
          address on {SITE.domain} and, where the source code is public, to its repository on GitHub.
        </p>
      </section>
      <div className="container">
        <ul className="product-list">
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} product={p} first={i === 0} />)}
        </ul>
      </div>
      <section className="page-cta container" aria-labelledby="products-cta">
        <h2 id="products-cta" className="page-cta__title" data-reveal>Questions about a product?</h2>
        <div className="page-cta__actions" data-reveal>
          <a className="btn" href="/contact">Contact SINC</a>
          <a className="btn btn-ghost" href="/about">About SINC</a>
        </div>
      </section>
    </PageShell>
  );
}

function ProductCard({ product: p, first }: { product: Product; first: boolean }) {
  return (
    <li className={`product-card product--${p.tone}`} data-reveal>
      <div className="product-card__text">
        <div className="product-card__head">
          <ProductLogo product={p} size={64} eager={first} />
          <div>
            <h3 className="product-card__name"><a href={productPath(p)}>{p.name}</a></h3>
            <p className="product-card__category">{p.category}</p>
          </div>
        </div>
        <p className="product-card__summary">{p.shortDescription}</p>
        {p.status && <p className="product-status">{p.status}</p>}
        <ProductLinks product={p} detail />
      </div>
      {p.coverImage && <ProductShot shot={p.coverImage} eager={first} sizes="(min-width: 900px) 620px, 92vw" />}
    </li>
  );
}
