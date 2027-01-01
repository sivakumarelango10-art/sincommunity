import { productImage, productPath, type Product, type Screenshot } from "../data/products";
import { IconArrowUpRight, IconGitHub } from "../components/ui";

export function ProductLogo({ product: p, size, eager = false }: { product: Product; size: number; eager?: boolean }) {
  return (
    <span className="product-logo">
      <img src={productImage(`${p.slug}-logo-256.webp`)} srcSet={`${productImage(`${p.slug}-logo-128.webp`)} 128w, ${productImage(`${p.slug}-logo-256.webp`)} 256w`}
        sizes={`${size}px`} width={size} height={size} alt={`${p.name} logo`} loading={eager ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}

/** A screenshot: wide on larger screens, the tall phone version on small ones. The size is known before it loads. */
export function ProductShot({ shot, eager = false, sizes }: { shot: Screenshot; eager?: boolean; sizes: string }) {
  const src = (v: string) => productImage(`${shot.image}-${v}.webp`);
  return (
    <figure className="product-shot">
      <picture>
        <source media="(max-width: 599px)" srcSet={src("phone")} width={780} height={1200} />
        <img src={src("800")} srcSet={`${src("800")} 800w, ${src("1600")} 1600w`} sizes={sizes} width={1600} height={1000}
          alt={shot.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      </picture>
      {shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  );
}

/** The product's links. Only links that exist are shown; a private repository is named as such, never linked. */
export function ProductLinks({ product: p, detail = false }: { product: Product; detail?: boolean }) {
  return (
    <div className="product-links">
      {p.websiteUrl && (
        <a className="btn" href={p.websiteUrl} target="_blank" rel="noopener noreferrer">
          Visit Product <IconArrowUpRight /><span className="sr-only">(opens {p.name} in a new tab)</span>
        </a>
      )}
      {p.githubUrl
        ? (
          <a className="btn btn-ghost" href={p.githubUrl} target="_blank" rel="noopener noreferrer">
            <IconGitHub /> View GitHub <span className="sr-only">(opens the source code of {p.name} in a new tab)</span>
          </a>
        )
        : <p className="product-links__note">Source code not publicly available</p>}
      {(detail || p.documentationUrl) && (
        <div className="product-links__more">
          {detail && <a className="text-link" href={productPath(p)}>More about {p.name}</a>}
          {p.documentationUrl && (
            <a className="text-link" href={p.documentationUrl} target="_blank" rel="noopener noreferrer">
              Help pages <IconArrowUpRight /><span className="sr-only">(opens the help pages of {p.name} in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
