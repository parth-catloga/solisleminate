"use client";

import { useState } from "react";
import SlideUp from "@/components/SlideUp"; 
import Image from "next/image";

export default function SpecificationTables() {
  const [activeTab, setActiveTab] = useState("table1");

  const CheckMark = () => (
    <img src="/images/tick-circle.svg" alt="check" className="mx-auto w-6 h-6" />
  );

  // Table 1 Data - Morpinchh Standards
  const table1Data = [
    { no: 1, property: "Thickness Tolerance", is204695: "± 10 %", typical: "± 10 %", is204695Typical: "± 10 % ± 10 %" },
    { no: 2, property: "Appearance", is204695: "No ABC Defect", typical: "NO ABC Defect", is204695Typical: "No ABC Defect No ABC Defect" },
    { no: 3, property: "Surface Wear Resistance", is204695: "> 350", typical: "> 400", is204695Typical: ">150 >150" },
    { no: 4, property: "Boiling Wear Resistance", is204695: "-", typical: "-", is204695Typical: "-" },
    { no: 5, property: "Thickness Increase (Max)", is204695: "12%", typical: "8%", is204695Typical: "12% 8 %" },
    { no: 6, property: "Weight Increase (Max)", is204695: "10%", typical: "8%", is204695Typical: "10% 8%" },
    { no: 7, property: "High Temperature Resistance", is204695: "Slight Effect", typical: "Slight Effect", is204695Typical: "Slight Effect Slight Effect" },
    { no: 8, property: "Satin Resistance", is204695: "-", typical: "-", is204695Typical: "-" },
    { no: 9, property: "Reagents 1 and 2", is204695: "No Effect", typical: "No Effect", is204695Typical: "No Effect No Effect" },
    { no: 10, property: "Reagents 3 and 4", is204695: "Slight Effect", typical: "Slight Effect", is204695Typical: "Slight Effect Slight Effect" },
    { no: 11, property: "Small Dia Ball Resistance", is204695: "20N", typical: "22 N", is204695Typical: "15N 17.5N" },
    { no: 12, property: "Dimensional Stability MD (Max)", is204695: "0.505", typical: "0.32%", is204695Typical: "0.50% 0.50%" },
    { no: 13, property: "CD (Max)", is204695: "0.80%", typical: "0.70%", is204695Typical: "0.80% 0.70%" },
    { no: 14, property: "Resistance To Dry Heat", is204695: "Slight Change", typical: "Slight Change", is204695Typical: "Slight Change Slight Change" },
    { no: 15, property: "Resistance to Cigarette Burn", is204695: "Moderate Change", typical: "Moderate Change", is204695Typical: "Moderate Change Moderate Change" },
  ];

  // Table 2 Data - Pastelium
  const table2Data = [
    { no: 1, properties: 'Resistance to surface wear\nResistance water\n-Mass increase (%)\n-Thickness increase (%)\n-Appearance', specifiedIS2049: '150 [Revolutions]\n10.0 [maximum]\n11.8 [Maximum]\nNot worse than 4', asPerIS2046: '○', specifiedIS20451995: '350 [Revolutions]\n\n7.5 [Maximum]\n8.5 [Maximum]\nNot worse than 4', pastelium: '○' },
    { no: 2, properties: 'Resistance to dry heat 180c\n\nDimensional stability at delevated temperature-Longitudinal [%]', specifiedIS2049: 'Not worse than 4\n\n0.55 [Maximum]', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4\n\n0.44 [Maximum]', pastelium: '○' },
    { no: 3, properties: 'Transverse [%]', specifiedIS2049: '1.025 [Maximum]', asPerIS2046: '○', specifiedIS20451995: '0.86 [Maximum]', pastelium: '○' },
    { no: 4, properties: 'Dimensional stability at 20c\n-Longitudinal [%]\n-Transverse [%]\nResistance to impact by small diameter ball', specifiedIS2049: '0.375 [maximum]\n0.60 [maximum]\n\n20N [Minimum]', asPerIS2046: '○', specifiedIS20451995: '0.31 [Maximum]\n0.49 [maximum]\n\n20N [Minimum]', pastelium: '○' },
    { no: 5, properties: 'Resistance to cracking', specifiedIS2049: 'Not worse than 4', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4', pastelium: '○' },
    { no: 6, properties: 'Resistance to scratching', specifiedIS2049: '2N [Minimum]', asPerIS2046: '○', specifiedIS20451995: '2 N [Minimum]', pastelium: '○' },
    { no: 7, properties: 'Resistance to staining', specifiedIS2049: 'Not worse than 5', asPerIS2046: '○', specifiedIS20451995: 'Not Worse than 5', pastelium: '○' },
    { no: 8, properties: 'Resistance to color change\n(wooden standards)\n-in xenon arc light', specifiedIS2049: 'Not worse than 6', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 6', pastelium: '○' },
    { no: 9, properties: 'In enclosed carbon arc light', specifiedIS2049: 'Not worse than 5', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 5', pastelium: '○' },
    { no: 10, properties: 'Resistance to cigarette burns', specifiedIS2049: 'Not worse than 3', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 3', pastelium: '○' },
    { no: 11, properties: 'Resistance to Steam', specifiedIS2049: 'Not worse than 4', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4', pastelium: '○' },
    { no: 12, properties: 'Appearance', specifiedIS2049: 'Should be free from\nforeign particles', asPerIS2046: '○', specifiedIS20451995: 'Should be free from\nForeign Particles', pastelium: '○' },
  ];

  // Table 3 Data - Woodolis Standards
  const table3Data = [
    { no: 1, properties: 'Resistance to surface water', specifiedIS2049: '350 [Revolutions]', asPerIS2046: '○', specifiedIS20451995: '350 [Revolutions]', pastelium: '○' },
    { no: 2, properties: 'Resistance to immersion in\nboiling water - mass\nincrease [%] - Thickness\nincrease [%] - Appearance', specifiedIS2049: '10.0 [Maximum]\n11.8 [Maximum]\nNot worse than 4', asPerIS2046: '○', specifiedIS20451995: '7.5 [Maximum]\n8.5 [Maximum]\nNot worse than 4', pastelium: '○' },
    { no: 3, properties: 'Resistance to dry heat 180 c', specifiedIS2049: 'Not worse than 4', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4', pastelium: '○' },
    { no: 4, properties: 'Dimensional stability at\ndelevated temperature -\nLongitudinal [%]\nTransverse [%]', specifiedIS2049: '0.55 [Maximum]\n1.025 [Maximum]', asPerIS2046: '○', specifiedIS20451995: '0.44 [Maximum]\n0.86 [Maximum]', pastelium: '○' },
    { no: 5, properties: 'Dimensional stability at 20c\n- Longitudinal [%]\nTransverse [%]', specifiedIS2049: '0.375 [Maximum]\n0.60 [Maximum]', asPerIS2046: '○', specifiedIS20451995: '0.31 [Maximum]\n0.49 [Maximum]', pastelium: '○' },
    { no: 6, properties: 'Resistance to impact by\nsmall diameter ball', specifiedIS2049: '20 N [Minimum]', asPerIS2046: '○', specifiedIS20451995: '20 N [Minimum]', pastelium: '○' },
    { no: 7, properties: 'Resistance to Cracking', specifiedIS2049: 'Not worse than 4', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4', pastelium: '○' },
    { no: 8, properties: 'Resistance to Scratching', specifiedIS2049: '2 N [Minimum]', asPerIS2046: '○', specifiedIS20451995: '2 N [Minimum]', pastelium: '○' },
    { no: 9, properties: 'Resistance to staining', specifiedIS2049: 'Not worse than 5', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 5', pastelium: '○' },
    { no: 10, properties: 'Resistance to color change\n(wooden standards) - In xenon\narc light -In enclosed carbon\narc light', specifiedIS2049: 'Not worse than 6\nNot worse than 5', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 6\nNot worse than 5', pastelium: '○' },
    { no: 11, properties: 'Resistance to cigarette burns', specifiedIS2049: 'Not worse than 3', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 3', pastelium: '○' },
    { no: 12, properties: 'Resistance to steam', specifiedIS2049: 'Not worse than 4', asPerIS2046: '○', specifiedIS20451995: 'Not worse than 4', pastelium: '○' },
    { no: 13, properties: 'Appearance', specifiedIS2049: 'Should be free from\nforeign particles', asPerIS2046: '○', specifiedIS20451995: 'Should be free from\nforeign Particles', pastelium: '○' },
  ];

  const tabs = [
    { id: "table1", label: "Morpinchh Standards", img: "/images/Morpinchh.png" },
    { id: "table2", label: "Specification Table 2", img: "/images/Pastelium.png" },
    { id: "table3", label: "Woodolis Standards", img: "/images/Woodolis.png" },
  ];

  return (
    <section className="sepcification_section pt-[60px] lg:pt-[100px] pb-[40px] lg:pb-[120px]">
      <div className="container">

        {/* Header */}
         <SlideUp isInView={true} delay={0.2}>
        <div className="flex md:items-center justify-between gap-[30px] mb-[40px] lg:mb-[80px] flex-col md:flex-row">
          <h1 className="text-[50px] lg:text-[100px] leading-[50px] lg:leading-[100px] -tracking-[1px] lg:-tracking-[2px] text-[#6B3E2C] font-serif">
            Specifications
          </h1>

          <nav className="flex gap-[10px]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id ? "bg-[#fff]" : ""
                }`}
              >
                <Image src={tab.img} alt={tab.label} className="object-contain" width={89} height={50} />
              </button>
            ))}
          </nav>
        </div>
        </SlideUp>

        {/* -------------------- TABLES WITH SLIDEUP -------------------- */}

        <SlideUp isInView={true} delay={0.5}>
          {/* Table 1 */}
          {activeTab === "table1" && (
            <div className="overflow-hidden rounded-xl border border-[#D6D6D6]">
              <div className="overflow-x-auto">
                <table className="w-[1031px] lg:w-[1238px] bg-[#EEE] text-black">
                  <thead className="bg-[#EEE]">
                    <tr>
                      <th className="w-[69px] px-[8px] py-[13px] text-center font-sans font-semibold text-[16px] border-r border-b border-[#D6D6D6]">
                        No.
                      </th>
                      <th className="w-[292px] px-[8px] py-[13px] text-left font-sans font-semibold text-[16px] border-r border-b border-[#D6D6D6]">
                        PROPERTY HGS TYPE
                      </th>
                      <th className="w-[292px] px-[8px] py-[13px] text-center font-sans font-semibold text-[16px] border-r border-b border-[#D6D6D6]">
                        IS2046-95 HGS
                      </th>
                      <th className="w-[292px] px-[8px] py-[13px] text-center font-sans font-semibold text-[16px] border-r border-b border-[#D6D6D6]">
                        TYPICAL VALUE VGS TYPE
                      </th>
                      <th className="w-[292px] px-[8px] py-[13px] text-center font-sans font-semibold text-[16px] border-b border-[#D6D6D6]">
                        IS2046/95 TYPICAL VALUE VGS
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {table1Data.map((row) => (
                      <tr key={row.no}>
                        <td className="w-[69px] px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.no}
                        </td>
                        <td className="w-[292px] px-[8px] py-[13px] text-left border-r border-b border-[#D6D6D6]">
                          {row.property}
                        </td>
                        <td className="w-[292px] px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.is204695}
                        </td>
                        <td className="w-[292px] px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.typical}
                        </td>
                        <td className="w-[292px] px-[8px] py-[13px] text-center border-b border-[#D6D6D6]">
                          {row.is204695Typical}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 2 */}
          {activeTab === "table2" && (
            <div className="overflow-hidden rounded-xl border border-[#D6D6D6]">
              <div className="overflow-x-auto">
                <table className="min-w-[1238px] w-[1238px] bg-[#EEE] text-black">
                  <thead>
                    <tr>
                      <th className="w-[69px] px-[8px] py-[13px] text-center font-semibold font-sans border-r border-b border-[#D6D6D6]">
                        No.
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-left font-semibold font-sans border-r border-b border-[#D6D6D6]">
                        PROPERTIES
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-semibold border-r border-b border-[#D6D6D6]">
                        SPECIFIED VALUES AS PER IS: 2049-1995, TYPE 5, HGS
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-semibold border-r border-b border-[#D6D6D6]">
                        AS PER IS:2046
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-semibold border-r border-b border-[#D6D6D6]">
                        SPECIFIED VALUES AS PER IS:2045-1995, TYPE 5, HGS
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-semibold border-b border-[#D6D6D6]">
                        PASTELIUM CONFIRMS
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {table2Data.map((row) => (
                      <tr key={row.no}>
                        <td className="px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.no}
                        </td>
                        <td className="px-[8px] py-[13px] whitespace-pre-line text-left border-r border-b border-[#D6D6D6]">
                          {row.properties}
                        </td>
                        <td className="px-[8px] py-[13px] text-center whitespace-pre-line border-r border-b border-[#D6D6D6]">
                          {row.specifiedIS2049}
                        </td>
                        <td className="px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.asPerIS2046 === "○" ? <CheckMark /> : row.asPerIS2046}
                        </td>
                        <td className="px-[8px] py-[13px] text-center whitespace-pre-line border-r border-b border-[#D6D6D6]">
                          {row.specifiedIS20451995}
                        </td>
                        <td className="px-[8px] py-[13px] text-center border-b border-[#D6D6D6]">
                          {row.pastelium === "○" ? <CheckMark /> : row.pastelium}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 3 */}
          {activeTab === "table3" && (
            <div className="overflow-hidden rounded-xl border border-[#D6D6D6]">
              <div className="overflow-x-auto">
                <table className="min-w-[1238px] w-[1238px] bg-[#EEE] text-black">
                  <thead>
                    <tr>
                      <th className="w-[69px] px-[8px] py-[13px] text-center font-sans font-semibold border-r border-b border-[#D6D6D6]">
                        No.
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-left font-sans font-semibold border-r border-b border-[#D6D6D6]">
                        PROPERTIES
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-sans font-semibold border-r border-b border-[#D6D6D6]">
                        SPECIFIED VALUES AS PER IS: 2049-1995
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-sans font-semibold border-r border-b border-[#D6D6D6]">
                        AS PER IS:2046
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-sans font-semibold border-r border-b border-[#D6D6D6]">
                        SPECIFIED VALUES AS PER IS:2045-1995
                      </th>
                      <th className="w-[234px] px-[8px] py-[13px] text-center font-sans font-semibold border-b border-[#D6D6D6]">
                        PASTELIUM CONFIRMS
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {table3Data.map((row) => (
                      <tr key={row.no}>
                        <td className="w-[69px] px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.no}
                        </td>
                        <td className="w-[234px] px-[8px] py-[13px] text-left whitespace-pre-line border-r border-b border-[#D6D6D6]">
                          {row.properties}
                        </td>
                        <td className="w-[234px] px-[8px] py-[13px] text-center whitespace-pre-line border-r border-b border-[#D6D6D6]">
                          {row.specifiedIS2049}
                        </td>
                        <td className="w-[234px] px-[8px] py-[13px] text-center border-r border-b border-[#D6D6D6]">
                          {row.asPerIS2046 === "○" ? <CheckMark /> : row.asPerIS2046}
                        </td>
                        <td className="w-[234px] px-[8px] py-[13px] text-center whitespace-pre-line border-r border-b border-[#D6D6D6]">
                          {row.specifiedIS20451995}
                        </td>
                        <td className="w-[234px] px-[8px] py-[13px] text-center border-b border-[#D6D6D6]">
                          {row.pastelium === "○" ? <CheckMark /> : row.pastelium}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </SlideUp>

      </div>
    </section>
  );
}
