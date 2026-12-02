import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import HeavyDoubleSideImg from "./productsImg/HEAVY DOUBLE SIDE ABRASIVE BELT GRINDER.jpg";
import { useEffect } from "react";

function HeavyDoubleSide() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const tableData = [
        { model: "KHBG-01", hp: "3", kw: "2.20", phase: "3", rpm: "2800", rubberWheel: "250x50x25", beltSize: "50x2000" },
        { model: "KHBG-02", hp: "5", kw: "3.70", phase: "3", rpm: "2800", rubberWheel: "250x50x25", beltSize: "50x2000" },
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
                        <th className="py-2 px-4 border-b text-left">R.P.M.</th>
                        <th className="py-2 px-4 border-b text-left">Rubber Wheel Size (mm)</th>
                        <th className="py-2 px-4 border-b text-left">Belt Size (mm)</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index} className={`${index % 2 === 0 ? "bg-gray-100" : "bg-gray-50"} hover:bg-gray-200`}>
                            <td className="py-2 px-4 border-b text-gray-800">{row.model}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.hp}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.kw}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.phase}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.rpm}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.rubberWheel}</td>
                            <td className="py-2 px-4 border-b text-gray-800">{row.beltSize}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div>
            <SEO
                title="Heavy Double Side Abrasive Belt Grinder | Krishna Enterprise Rajkot"
                description="FastMake Heavy Double Side Abrasive Belt Grinder (3 HP & 5 HP, Three Phase, 2800 RPM, 50x2000mm belt) manufactured by Krishna Enterprise, Rajkot."
                keywords="Heavy Double Side Abrasive Belt Grinder, FastMake Belt Grinder, Krishna Enterprise Rajkot"
                path="/product/16"
                productSchema={{ name: "Heavy Double Side Abrasive Belt Grinder" }}
            />
            <Navbar />
            <div className="mx-auto px-4 flex flex-col lg:flex-row items-start lg:items-center gap-4 py-6 bg-gray-50">
                <div className="lg:w-[35vw] w-full flex justify-center lg:justify-start">
                    <OptimizedImage
                        src={HeavyDoubleSideImg}
                        width={1200}
                        height={800}
                        priority
                        className="w-full sm:w-2/3 lg:w-3/4 xl:w-2/3 lg:ml-32 border-2 h-auto"
                        alt="Heavy Double Side Abrasive Belt Grinder"
                    />
                </div>

                <div className="lg:w-1/2 w-full">
                    <h1 className="text-4xl font-bold mb-6 text-gray-800">
                    HEAVY DOUBLE SIDE ABRASIVE BELT GRINDER
                    </h1>
                    {renderTable(tableData)}
                </div>
            </div>
            <ContactCopy />
        </div>
    );
}

export default HeavyDoubleSide;
