import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../productData";

export function generateStaticParams() {
  return products.flatMap((product) => [
    { slug: product.slug },
    ...(product.aliases ?? []).map((slug) => ({ slug })),
  ]);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return {};
  }

  return {
    title: `${product.heroTitle.join(" ")} | Bull Reefer`,
    description: `${product.heroTitle.join(" ")} technical information and contact form.`,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <ProductHero product={product} />
      <ProductDetails product={product} />
      <ProductContact namePlaceholder={product.namePlaceholder} />
      <ProductFooter />
    </main>
  );
}

function ProductHero({ product }) {
  return (
    <section className="relative min-h-[300px] overflow-hidden bg-[url('/images/product-hero-bg.png')] bg-cover bg-bottom bg-no-repeat">
      <div className="absolute inset-0 bg-reeferBlue/60" />

      <header className="absolute left-1/2 top-0 z-10 flex w-full max-w-[1180px] -translate-x-1/2 items-start justify-between px-6 pt-9 md:px-8">
        <Link href="/" aria-label="Bull Reefer home" className="block w-[120px]">
          <Image src="/images/logo.png" alt="Bull Reefer Container Division" width={120} height={120} className="h-auto w-[120px]" priority />
        </Link>

        <nav aria-label="Product navigation" className="pt-10">
          <ul className="flex items-center gap-10 text-[16px] font-normal uppercase leading-none text-black">
            <li>
              <Link className="transition hover:text-white" href="/">Home</Link>
            </li>
            <li>
              <Link className="transition hover:text-white" href="/#products">Products</Link>
            </li>
            <li>
              <a className="transition hover:text-white" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <div className="absolute bottom-[38px] left-1/2 z-10 w-full max-w-[1120px] -translate-x-1/2 px-6 text-center">
        <h1 className="flex flex-col text-[42px] font-light uppercase leading-[1.25] tracking-[0.11em] text-[#202c3d] md:text-[70px]">
          {product.heroTitle.map((line) => (
            <span key={line} className="md:whitespace-nowrap">{line}</span>
          ))}
        </h1>
      </div>
    </section>
  );
}

function ProductDetails({ product }) {
  return (
    <section className="mx-auto mt-[140px] grid w-full max-w-[1100px] gap-16 px-6 md:grid-cols-2 md:px-8">
      <div className="md:pl-5 md:pt-[50px]">
        <h2 className="mb-5 flex flex-col text-[26px] font-extrabold uppercase leading-[1.1] text-black">
          {product.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>

        <ProductTable rows={product.tableRows} kind={product.kind} />

        <a
          href={product.dataSheet}
          target="_blank"
          rel="noreferrer"
          className="mt-[54px] inline-flex h-[46px] w-[200px] items-center justify-center bg-reeferBlue text-[16px] uppercase tracking-[0.22em] text-white transition hover:bg-[#208fd0]"
        >
          Data Sheet
        </a>
      </div>

      <div className="flex items-center justify-center md:pt-[70px]">
        <Image
          src={product.detailImage}
          alt={product.alt}
          width={600}
          height={600}
          className={`h-auto ${product.detailImageClass}`}
          priority
        />
      </div>
    </section>
  );
}

function ProductTable({ rows, kind }) {
  const leftWidth = kind === "generator" ? "w-[54%]" : "w-[34%]";

  return (
    <table className="w-full max-w-[440px] border-collapse border border-[#9d9d9d] text-[16px] leading-[1.45] text-[#555]">
      <tbody>
        {rows.map(([label, value], index) => (
          <tr key={`${label}-${value}-${index}`} className={kind === "generator" ? "h-[51px]" : "h-[51px]"}>
            <td className={`${leftWidth} whitespace-pre-line border border-[#9d9d9d] px-4 py-3 align-middle font-semibold`}>
              {label}
            </td>
            <td className="whitespace-pre-line border border-[#9d9d9d] px-4 py-3 align-middle">
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ProductContact({ namePlaceholder }) {
  return (
    <section id="contact" className="px-6 pb-[68px] pt-[64px]">
      <h2 className="text-center text-[42px] font-bold leading-none text-black">Contact</h2>

      <form className="mx-auto mt-11 w-full max-w-[515px]" action="#" method="post">
        <div className="space-y-[10px]">
          <input className="product-field" type="text" name="name" placeholder={namePlaceholder} />
          <input className="product-field" type="tel" name="phone" placeholder="Phone Number" />
          <input className="product-field" type="email" name="email" placeholder="Email" />
          <textarea className="product-field min-h-[95px] resize-y py-3" name="message" placeholder="Message" />
        </div>

        <button
          type="submit"
          className="mt-[10px] flex h-[45px] w-full items-center justify-center bg-reeferBlue text-[16px] tracking-[0.26em] text-white transition hover:bg-[#208fd0]"
        >
          Send
        </button>
      </form>
    </section>
  );
}

function ProductFooter() {
  return (
    <footer className="relative min-h-[172px] px-6 pb-10">
      <div className="mx-auto flex max-w-[1120px] items-end justify-center gap-24">
        <Image src="/images/logo.png" alt="Bull Reefer Container Division" width={82} height={82} className="h-auto w-[82px]" />
        <p className="pb-5 text-[14px] text-black">©2024 Bull Reefer. All right reserved.</p>
      </div>
    </footer>
  );
}
