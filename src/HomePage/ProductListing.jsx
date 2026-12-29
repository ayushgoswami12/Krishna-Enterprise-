import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import OptimizedImage from "../components/OptimizedImage";

import benchgrinders4bearings from "../ProductsPage/productsImg/BENCH GRINDERS (FOUR BEARINGS) THREE PHASE.jpg";
import doublesidegrinder from "../ProductsPage/productsImg/DOUBLESIDE ABRASIVE BELT GRINDER THREE PHASE.jpg";
import pipegrinder4 from "../ProductsPage/productsImg/PIPE GRINDERS (FOUR BEARINGS) THREE & SINGLE PHASE.jpg";
import polishercum from "../ProductsPage/productsImg/POLISHER CUM ABRASIVE BELT MACHINE.jpg";

const EASE = [0.22, 1, 0.36, 1];

const FEATURED_PRODUCTS = [
  {
    id: 1,
    category: "Grinders",
    name: "Bench Grinders",
    spec: "Four Bearings • Three Phase",
    image: benchgrinders4bearings,
    width: 800,
    height: 1200,
  },
  {
    id: 2,
    category: "Belt Line",
    name: "Doubleside Abrasive Belt Grinder",
    spec: "Heavy Workshop • Three Phase",
    image: doublesidegrinder,
    width: 800,
    height: 1200,
  },
  {
    id: 9,
    category: "Pipe Grinders",
    name: "Pipe Grinders (Four Bearings)",
    spec: "Three & Single Phase • Heavy",
    image: pipegrinder4,
    width: 800,
    height: 1200,
  },
  {
    id: 5,
    category: "Polishers",
    name: "Polisher Cum Abrasive Belt Machine",
    spec: "Dual Function • Industrial",
    image: polishercum,
    width: 800,
    height: 1200,
  },
];

function ProductListing() {
  const reduce = useReducedMotion();

  return (
    <section
      id="ProductListing"
      className="w-full scroll-mt-24 border-y border-black/[0.08] bg-white py-14 text-[#0b0b0b] antialiased md:py-20"
      aria-label="Featured FastMake products"
      style={{
        fontFamily:
          '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      }}
    >
      <div className="mx-auto box-border w-full max-w-[1360px] px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          className="mb-8 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:mb-10 md:flex-row md:items-end md:pb-7"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div>
            <p className="m-0 mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b0b0b]/60">
              FastMake Lineup
            </p>
            <h2 className="m-0 text-3xl font-medium leading-[1.06] tracking-[-0.045em] text-[#0b0b0b] sm:text-5xl">
              Core Workshop Machines<span className="font-bold text-[#e10600]">.</span>
            </h2>
          </div>

          <Link
            to="/Products"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-black/15 bg-[#f6f6f4] px-5 py-2.5 text-xs font-semibold text-[#0b0b0b] no-underline transition-colors duration-200 hover:border-[#0b0b0b] hover:bg-[#0b0b0b] hover:text-white"
          >
            <span>All products</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>

        {/* 4-Column Equal-Height Grid */}
        <div className="grid grid-cols-2 items-stretch gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {FEATURED_PRODUCTS.map((item, idx) => (
            <motion.div
              key={item.id}
              className="h-full"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE }}
            >
              <Link
                to={`/product/${item.id}`}
                className="group box-border flex h-full flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#fafaf8] text-inherit no-underline transition-all duration-300 hover:-translate-y-1 hover:border-black/25 hover:bg-white hover:shadow-[0_16px_34px_rgba(11,11,11,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10600]"
              >
                <div className="flex h-44 w-full shrink-0 items-center justify-center bg-[#ededeb]/75 p-4 sm:h-52 sm:p-5 lg:h-56">
                  <OptimizedImage
                    src={item.image}
                    alt={`${item.name} - FastMake`}
                    width={item.width}
                    height={item.height}
                    className="max-h-full max-w-[85%] object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-start p-4 sm:p-5">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0b0b0b]/55">
                    {item.category}
                  </span>

                  <h3 className="m-0 min-h-[2.6rem] text-sm font-medium leading-[1.3] tracking-[-0.02em] text-[#0b0b0b] transition-colors group-hover:text-[#e10600] sm:min-h-[2.85rem] sm:text-[15px]">
                    {item.name}
                  </h3>

                  <p className="mt-1 mb-0 text-xs text-[#0b0b0b]/65">
                    {item.spec}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 text-xs font-semibold text-[#0b0b0b]">
                    <span className="transition-colors group-hover:text-[#e10600]">
                      View specs
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#e10600]"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Primary CTA */}
        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            to="/Products"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-7 py-3.5 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#e10600]"
          >
            <span>Check out all products</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductListing;
