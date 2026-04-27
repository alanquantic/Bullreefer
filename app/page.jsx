import Image from "next/image";
import Link from "next/link";
import { products } from "./productData";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-reeferText">
      <section id="home" className="relative min-h-[742px] overflow-hidden bg-[url('/images/hero-bg.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-white/30" />

        <header className="absolute left-1/2 top-0 z-10 flex w-full max-w-[1180px] -translate-x-1/2 items-start justify-between px-6 pt-9 md:px-8">
          <a href="#home" aria-label="Bull Reefer home" className="block w-[120px]">
            <Image src="/images/logo.png" alt="Bull Reefer Container Division" width={120} height={120} className="h-auto w-[120px]" priority />
          </a>

          <nav aria-label="Main navigation" className="pt-10">
            <ul className="flex items-center gap-10 text-[13px] font-medium uppercase leading-none text-reeferNav">
              <li>
                <a className="transition hover:text-reeferBlue" href="#home">Home</a>
              </li>
              <li>
                <a className="transition hover:text-reeferBlue" href="#products">Products</a>
              </li>
              <li>
                <a className="transition hover:text-reeferBlue" href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </header>

        <div className="relative z-10 mx-auto flex max-w-[980px] flex-col items-center px-6 pt-[205px] text-center">
          <h1 className="text-[58px] font-light uppercase leading-[0.95] tracking-[0.18em] text-[#292c31] md:text-[72px]">
            Bull Reefer
          </h1>
          <p className="mt-4 text-[28px] font-bold uppercase leading-none tracking-[0.26em] text-[#292c31] md:text-[35px]">
            Container Division
          </p>
          <a
            href="#products"
            className="mt-10 inline-flex h-[45px] min-w-[242px] items-center justify-center bg-reeferBlue px-8 text-[14px] uppercase tracking-[0.2em] text-white transition hover:bg-[#208fd0]"
          >
            View Products
          </a>
        </div>
      </section>

      <section className="mx-auto grid min-h-[663px] w-full max-w-[1088px] items-center gap-14 px-6 py-20 md:grid-cols-[1fr_452px] md:px-8">
        <div className="max-w-[395px] text-[18px] leading-[1.22] text-reeferMuted md:pl-5">
          <p>
            Rely on BULL REEFER&apos;s experience. We specialize in delivering end-to-end solutions for refrigerated
            transportation, including generators and reefer containers.
          </p>
          <p className="mt-9">
            Our systems ensure that your products are kept at the optimal temperature, reducing the likelihood of damage.
          </p>
          <p className="mt-9">
            BULL REEFER generator sets are the backbone of global refrigerated transport. Engineered for reliability,
            durability, and economic efficiency, these cutting-edge technologies power refrigerated containers, safeguarding
            temperature-sensitive cargo and ensuring it arrives at its destination in perfect conditions
          </p>
        </div>

        <div className="justify-self-center">
          <Image
            src="/images/intro-ship.png"
            alt="Container ship loaded with reefer containers"
            width={452}
            height={452}
            className="h-auto w-full max-w-[452px] object-cover"
          />
        </div>
      </section>

      <section className="relative flex min-h-[455px] items-center justify-center overflow-hidden bg-[url('/images/banner-bg.png')] bg-cover bg-center bg-no-repeat px-6">
        <div className="absolute inset-0 bg-white/70" />
        <p className="relative z-10 max-w-[920px] text-center text-[24px] leading-[1.18] text-[#6f6f74] md:text-[31px]">
          BULL REEFER reefer containers offer superior insulation, advanced refrigeration systems, and remote monitoring
          capabilities. Ensure the freshness and quality of your perishable goods with our fuel-efficient and reliable
          solutions
        </p>
      </section>

      <section id="products" className="mx-auto min-h-[657px] w-full max-w-[1090px] px-6 pb-[92px] pt-[78px] md:px-0">
        <h2 className="text-[42px] font-bold leading-none text-black">Products</h2>

        <div className="mt-[102px] grid justify-items-center gap-x-[58px] gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.slug} className="flex w-full max-w-[245px] flex-col items-center text-center">
              <div className={`relative ${product.imageBox}`}>
                <Image src={product.thumbnail} alt={product.alt} fill sizes="230px" className="object-contain" />
              </div>
              <h3 className="mt-[82px] flex min-h-[78px] max-w-[245px] flex-col items-center justify-center text-[24px] font-extrabold uppercase leading-[1.16] text-black">
                {product.homeTitle.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <Link
                href={`/${product.slug}`}
                className="mt-4 inline-flex h-[45px] w-[183px] items-center justify-center bg-reeferBlue px-8 text-[16px] tracking-[0.22em] text-white transition hover:bg-[#208fd0]"
              >
                View more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 pb-[120px] pt-0">
        <h2 className="text-center text-[39px] font-bold leading-none text-black">Contact</h2>

        <form className="mx-auto mt-9 w-full max-w-[548px]" action="#" method="post">
          <div className="space-y-[10px]">
            <input className="field" type="text" name="name" placeholder="Name" />
            <input className="field" type="email" name="email" placeholder="Email" />
            <input className="field" type="tel" name="phone" placeholder="Phone number" />
            <input className="field" type="text" name="company" placeholder="Company" />
            <textarea className="field min-h-[96px] resize-y py-3" name="message" placeholder="Message" />
          </div>

          <div className="mt-[11px] flex h-[75px] w-[300px] items-center justify-between border border-[#d0d0d0] bg-[#fafafa] px-4 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="block h-7 w-7 border-2 border-[#555] bg-white" />
              <span className="text-[12px] font-bold text-[#2a2a2a]">No soy un robot</span>
            </div>
            <div className="text-center text-[9px] leading-tight text-[#777]">
              <div className="mx-auto mb-1 h-7 w-7 rounded-sm bg-[#63a6e8]" />
              reCAPTCHA
            </div>
          </div>

          <button
            type="submit"
            className="mt-[11px] flex h-[44px] w-full items-center justify-center bg-reeferBlue text-[14px] tracking-[0.26em] text-white transition hover:bg-[#208fd0]"
          >
            Send
          </button>
        </form>
      </section>

      <footer className="relative min-h-[140px] px-6 pb-10">
        <div className="mx-auto flex max-w-[1120px] items-end justify-center gap-24">
          <Image src="/images/logo.png" alt="Bull Reefer Container Division" width={82} height={82} className="h-auto w-[82px]" />
          <p className="pb-5 text-[12px] text-[#4b4b4b]">©2024 Bull Reefer. All right reserved.</p>
        </div>
      </footer>
    </main>
  );
}
