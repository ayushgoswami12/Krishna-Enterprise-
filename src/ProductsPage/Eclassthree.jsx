import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import EclassthreeImg from "./productsImg/E (class) Three Phase , 415 V, 50 Hz, Induction Motors.jpg";
import { useEffect } from "react";

function Eclassthree() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const tableData = [
        { model: "KM-01", hp: "0.50", kw: "0.37", phase: "3", framesize: "71 M", shaftdia: "16 mm", rpm: "1440" },
        { model: "KM-02", hp: "1", kw: "0.75", phase: "3", framesize: "80 L", shaftdia: "19 mm", rpm: "1440" },
        { model: "KM-03", hp: "2", kw: "1.5", phase: "3", framesize: "90 L", shaftdia: "24 mm", rpm: "1440" },
        { model: "KM-04", hp: "3", kw: "2.2", phase: "3", framesize: "100 L", shaftdia: "28 mm", rpm: "1440" },
        { model: "KM-05", hp: "5", kw: "3.7", phase: "3", framesize: "112 L", shaftdia: "28 mm", rpm: "1440" },
        { model: "KM-06", hp: "7.5", kw: "5.5", phase: "3", framesize: "132 M", shaftdia: "38 mm", rpm: "1440" },
        { model: "KM-07", hp: "10", kw: "7.5", phase: "3", framesize: "132 L", shaftdia: "38 mm", rpm: "1440" },
    ];

    const renderTable = (data) => (
        <div className="overflow-x-auto lg:overflow-x-hidden">
            <table className="table-auto w-full bg-white border border-gray-300 shadow-md">
                <thead>
                    <tr className="bg-gray-700 text-white">
                        <th className="py-2 px-4 border-b text-left">Model No.</th>
                        <th className="py-2 px-4 border-b text-left">Horse Power (HP)</th>
                        <th className="py-2 px-4 border-b text-left">KW</th>
                        <th className="py-2 px-4 border-b text-left">Phase</th>
                        <th className="py-2 px-4 border-b text-left">Frame Size</th>
                        <th className="py-2 px-4 border-b text-left">Shaft Diameter (mm)</th>
                        <th className="py-2 px-4 border-b text-left">RPM</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} className={`${index % 2 === 0 ? "bg-gray-100" : "bg-gray-50"} hover:bg-gray-200`}>
                            <td className="py-2 px-4 border-b text-gray-800">{row.model}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.hp}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.kw}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.phase}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.framesize}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.shaftdia}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.rpm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div>
            <SEO
                title="E (Class) Three Phase 415V 50Hz Induction Motors | Krishna Enterprise Rajkot"
                description="FastMake E-Class Three Phase 415V 50Hz Induction Motors (0.5 HP to 10 HP, 1440 RPM) manufactured by Krishna Enterprise, Rajkot."
                keywords="E Class Induction Motor, Three Phase 415V Motor, Electric Motor Rajkot, FastMake"
                path="/product/3"
                productSchema={{ name: "E (Class) Three Phase 415V 50Hz Induction Motors" }}
            />
            <Navbar />
            <div className="mx-auto px-4 flex flex-col lg:flex-row items-start lg:items-center gap-4 py-6 bg-gray-50">
                <div className="lg:w-[35vw] w-full flex justify-center lg:justify-start">
                    <OptimizedImage
                        src={EclassthreeImg}
                        width={1200}
                        height={800}
                        priority
                        className="w-full sm:w-2/3 lg:w-3/4 xl:w-2/3 lg:ml-32 border-2 h-auto"
                        alt="E-Class Three Phase 415V 50Hz Induction Motors"
                    />
                </div>

                <div className="lg:w-1/2 w-full">
                    <h1 className="text-4xl font-bold mb-6 text-gray-800">
                        E (Class) Three Phase, 415 V, 50 Hz, Induction Motors
                    </h1>
                    {renderTable(tableData)} {/* Render the table */}
                </div>
            </div>
            <ContactCopy />
        </div>
    );
}

export default Eclassthree;
