import { Link } from "react-router-dom";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import Navbar from "../HomePage/Navbar";
import Footer from "../HomePage/Footer";
import SEO from "./SEO";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8]">
      <SEO
        title="Page Not Found | Krishna Enterprise (FastMake)"
        description="The requested page could not be found. Browse FastMake electric motors, bench grinders, and polishers."
        path="/404"
      />
      <Navbar />
      <main id="main" className="page-shell flex-1 flex items-center py-16 lg:py-24">
        <div className="lx-wrap">
          <div className="max-w-2xl bg-[#FFFFFF] border border-[#E3E7ED] rounded-[8px] p-8 md:p-12">
            <p className="text-[14px] font-medium text-[#5B6677] mb-3">
              Error 404
            </p>
            <h1 className="text-[40px] leading-[1.15] font-semibold text-[#0F1B2D] mb-4">
              Page not found
            </h1>
            <p className="text-[16px] leading-[1.6] text-[#1B2430] mb-8">
              The machine page or link you followed may have moved. You can inspect all 16 FastMake models in our catalogue or return to the homepage.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/Products"
                className="min-h-[48px] px-6 inline-flex items-center gap-2 rounded-[8px] bg-[#F26A1B] hover:bg-[#D9580E] text-white font-medium text-[16px] transition-colors"
              >
                <span>Browse all 16 machines</span>
                <LuArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/"
                className="min-h-[48px] px-6 inline-flex items-center gap-2 rounded-[8px] bg-[#1F3A5F] hover:bg-[#0F1B2D] text-white font-medium text-[16px] transition-colors"
              >
                <LuArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                <span>Back to home</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
