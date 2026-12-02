import MainImg1 from "./1000035617.jpg";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import "./MainPage.css";

function MainPage() {
  return (
    <>
      <SEO
        title="Krishna Enterprise Rajkot | Electric Motors, Buff Polishers & Grinders (FastMake)"
        description="Welcome to Krishna Enterprise (FastMake), the leading manufacturer of Electric Motors, Buff Polishers, Belt Grinders & Bench Grinders in Rajkot, Gujarat."
        keywords="Krishna Enterprise Rajkot, FastMake, Electric Motors Rajkot, Buff Polishers, Belt Grinders, Bench Grinders, Industrial Machinery Gujarat"
        path="/"
      />
      {/* Main Heading */}
      <h1 className="mainHeading text-4xl sm:text-5xl md:text-6xl font-bold my-5 text-center px-4">
        Welcome to <span className="highlight">&ldquo;Krishna Enterprise.&rdquo;</span>
      </h1>

      {/* Content Section */}
      <div className="flex md:mt-32 mt-10 flex-col md:flex-row justify-around items-center px-4">
        {/* Text Content */}
        <div className="w-full md:w-1/2 p-4 text-center md:text-left">
          <div className="promo text-gray-900">We are also</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
            Passionate.
            <br />
            <span className="text-[#0f9898]">Innovative.</span>
            <br />
            <span>Authentic.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-4 font-bold text-blue-400">
            Welcome to Krishna Enterprise, the leading manufacturer of Electric Motors, Buff Polishers, Belt Grinders & Bench Grinders under the Brand FastMake.
          </p>
          <Link to="/Products">
            <button className="bg-[#0f9898] text-white py-2 px-6 rounded hover:bg-teal-700 transition duration-300">
              Discover More
            </button>
          </Link>
        </div>

        {/* Image Content */}
        <div className="w-full md:w-[30vw] p-4 text-center">
          <OptimizedImage
            src={MainImg1}
            alt="Double Side Abrasive Belt Grinder and Electric Motor by Krishna Enterprise in Rajkot"
            width={1000}
            height={943}
            priority
            className="mx-auto w-[80%] max-w-[300px] md:max-w-[600px] h-auto"
          />
        </div>
      </div>
    </>
  );
}

export default MainPage;
