import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from "../HomePage/Navbar";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import benchgrinders4bearings from "./productsImg/BENCH GRINDERS (FOUR BEARINGS) THREE PHASE.jpg";
import doublesidegrinder from "./productsImg/DOUBLESIDE ABRASIVE BELT GRINDER THREE PHASE.jpg";
import eclassthreee from "./productsImg/E (class) Three Phase , 415 V, 50 Hz, Induction Motors.jpg";
import aclassthree from "./productsImg/A (CLASS) Three Phase.jpg";
import polishercum from "./productsImg/POLISHER CUM ABRASIVE BELT MACHINE.jpg";
import beltsandermachine from "./productsImg/BELT SANDER MACHINE.jpg";
import FlangeMounting from './productsImg/Three Phase , 415 V, 50 Hz, Flange MountingInduction Motors.jpg';
import PipeGrinder2 from "./productsImg/Bench Grinders 2 phase .jpg";
import PipeGrinder4 from "./productsImg/PIPE GRINDERS (FOUR BEARINGS) THREE & SINGLE PHASE.jpg";
import PolishertwobearingsImg from "./productsImg/POLISHERS(TWO BEARINGS) THREE & SINGLE PHASE.jpg";
import PolisherfourbearingsImg from "./productsImg/POLISHERS(FOUR BEARINGS) THREE PHASE.jpg";
import BenchGrinder2BearingSingleImg from "./productsImg/BENCH GRINDER TWO BEARING SINGLE.jpg";
import GrindercumPolisher2Bearings from './productsImg/GRINDERS CUM POLISHERS (TWO BEARINGS).jpg';
import FlexibleshaftGrinder from './productsImg/FLEXIBLE SHAFT GRINDERS(WITHOUT SHAFT).jpg';
import HeavyDoubleSide from './productsImg/HEAVY DOUBLE SIDE ABRASIVE BELT GRINDER.jpg';

function ProductsMain() {
  const products = [
    { id: 1, name: 'Bench Grinder (Four Bearings) Three Phase', image: benchgrinders4bearings, width: 800, height: 1200 },
    { id: 2, name: 'Doubleside Abrasive Belt Grinder Three Phase', image: doublesidegrinder, width: 800, height: 1200 },
    { id: 3, name: 'E (Class) Three Phase Induction Motor', image: eclassthreee, width: 1200, height: 800 },
    { id: 4, name: 'A (Class) Three Phase Induction Motor', image: aclassthree, width: 1200, height: 800 },
    { id: 5, name: 'Polisher Cum Abrasive Belt Machine', image: polishercum, width: 800, height: 1200 },
    { id: 6, name: 'Belt Sander Machine', image: beltsandermachine, width: 1200, height: 800 },
    { id: 7, name: 'Flange Mounting Induction Motor', image: FlangeMounting, width: 1200, height: 800 },
    { id: 13, name: 'Bench Grinder Two Bearing Three Phase', image: BenchGrinder2BearingSingleImg, width: 1200, height: 800 },
    { id: 8, name: 'Bench Grinders (Four Bearings) Two Phase', image: PipeGrinder2, width: 1200, height: 800 },
    { id: 9, name: 'Pipe Grinders (Four Bearings) Three & Single Phase', image: PipeGrinder4, width: 1200, height: 800 },
    { id: 10, name: 'Polishers (Two Bearings) Three & Single Phase', image: PolishertwobearingsImg, width: 800, height: 1200 },
    { id: 11, name: 'Polishers (Four Bearings) Three Phase', image: PolisherfourbearingsImg, width: 800, height: 1200 },
    { id: 12, name: 'Bench Grinder Two Bearing Single Phase', image: BenchGrinder2BearingSingleImg, width: 1200, height: 800 },
    { id: 14, name: 'Grinders Cum Polishers (Two Bearings)', image: GrindercumPolisher2Bearings, width: 1200, height: 800 },
    { id: 15, name: 'Flexible Shaft Grinders (Without Shaft)', image: FlexibleshaftGrinder, width: 1200, height: 800 },
    { id: 16, name: 'Heavy Double Side Abrasive Belt Grinder', image: HeavyDoubleSide, width: 1200, height: 800 },
  ];

  const navigate = useNavigate();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleImageClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <>
      <SEO
        title="Industrial Products | Electric Motors, Polishers & Grinders | Krishna Enterprise"
        description="Browse FastMake industrial machinery by Krishna Enterprise Rajkot: Three & Single Phase Electric Motors, Bench Grinders, Buff Polishers, Belt Sanders, and Abrasive Belt Grinders."
        keywords="FastMake Products, Electric Motors Rajkot, Bench Grinders, Buff Polishers, Abrasive Belt Grinders, Belt Sander Machine, Pipe Grinder"
        path="/Products"
      />
      <div>
        <Navbar />
        <h1 className="mainHeading underline highlight text-center sm:text-5xl mt-3">
          Our Products
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {products.map((product, index) => (
          <div key={product.id} className="border-2 p-4 rounded-lg shadow-lg flex flex-col items-center">
            <div
              className={`w-full flex items-center justify-center overflow-hidden ${
                product.id === 1 || product.id === 5 ? 'h-[400px]' : 'h-[300px]'
              }`}
              onClick={() => handleImageClick(product.id)}
            >
              <OptimizedImage
                className={`max-h-full max-w-full object-contain transition-transform duration-300 transform hover:scale-110 hover:cursor-pointer ${
                  product.id === 3 || product.id === 4 ? 'h-auto w-auto' : ''
                }`}
                src={product.image}
                alt={`${product.name} - FastMake by Krishna Enterprise`}
                width={product.width}
                height={product.height}
                priority={index < 6}
              />
            </div>
            <div className={`mt-2 text-center ${product.id === 3 || product.id === 4 ? 'pt-10' : ''}`}>
              <h2 className="text-lg font-bold">{product.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductsMain;
