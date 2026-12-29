import Navbar from "../HomePage/Navbar";
import Footer from "../HomePage/Footer";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { COMPANY_INFO } from "../data/products";

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8]">
      <SEO
        title="Privacy Policy | Krishna Enterprise (FastMake) Rajkot"
        description="Privacy policy for quote inquiries and machine specification requests submitted to Krishna Enterprise, Rajkot."
        path="/Privacy"
      />
      <Navbar />
      <main id="main" className="page-shell flex-1 py-12 lg:py-24">
        <div className="lx-wrap">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Privacy Policy" },
            ]}
          />
          <article className="max-w-3xl bg-[#FFFFFF] border border-[#E3E7ED] rounded-[8px] p-8 md:p-12 space-y-6">
            <h1 className="text-[40px] leading-[1.15] font-semibold text-[#0F1B2D]">
              Privacy Policy
            </h1>
            <p className="text-[16px] leading-[1.6] text-[#5B6677]">
              Last updated: 2026 · Krishna Enterprise (FastMake), Rajkot, Gujarat
            </p>
            <section className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#0F1B2D]">
                1. Information submitted through quote forms
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#1B2430]">
                When you submit a factory quotation request, we collect only the name, phone number, selected machine model, and inquiry details you type so our Rajkot sales engineers can send pricing and dispatch availability.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#0F1B2D]">
                2. How we use inquiry details
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#1B2430]">
                Inquiry submissions are transmitted via EmailJS directly to our factory desk. Krishna Enterprise never sells, rents, or shares customer phone numbers or workshop requirements with third-party marketers.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#0F1B2D]">
                3. Direct contact &amp; data requests
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#1B2430]">
                To update or remove an inquiry record, call{" "}
                <a href={`tel:${COMPANY_INFO.phone}`} className="text-[#1F3A5F] underline">
                  {COMPANY_INFO.phoneDisplay}
                </a>{" "}
                or write to{" "}
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#1F3A5F] underline">
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
