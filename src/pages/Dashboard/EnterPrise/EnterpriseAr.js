// import React, { useEffect, useRef, useState } from "react";
// import { Button, Card, Col, Container, Row } from "react-bootstrap";
// import { DownloadTableExcel } from "react-export-table-to-excel";
// import { FaFileDownload } from "react-icons/fa";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchEnterPriseReportAR } from "../../../redux/enterPriseslice/EnterPriseSlice";
// import Skeleton from "react-loading-skeleton";
// const EnterPriseAr = () => {
//   const tableRef = useRef(null);
//   const [rowData, setRowData] = useState([]);
//   const dispatch = useDispatch();
//   const { enterPriseARReportData, isLoadingEnterPriseAR } = useSelector(
//     (state) => state.enterPriseReportSlices
//   );
//   useEffect(() => {
//     dispatch(fetchEnterPriseReportAR());
//   }, []);
//   // console.log("enterPriseARReportData", enterPriseARReportData);
//   const renderTableHeader = () => {
//     return (
//       <tr>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Clinics
//         </th>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Bal 0-30
//         </th>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Bal 31-60
//         </th>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Bal 61-90
//         </th>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Bal Over 90
//         </th>
//         <th
//           className="text-center text-white"
//           style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
//         >
//           Total Bal
//         </th>
//       </tr>
//     );
//   };

//   useEffect(() => {
//     if (enterPriseARReportData && enterPriseARReportData.length > 0) {
//       setRowData(enterPriseARReportData);
//     } else {
//       setRowData([]);
//     }
//   }, [enterPriseARReportData]);
//   const renderTableRows = () => {
//     return rowData?.map((data, index) => (
//       <tr key={index}>
//         <td
//           className="text-right"
//           style={{ paddingTop: "14px", fontWeight: "bold" }}
//         >
//           {data?.clinicName || ""}
//         </td>
//         <td className="text-right" style={{ paddingTop: "14px" }}>
//           {data?.total_Bal_0_30?.toLocaleString(undefined, {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }) || "0.00"}
//         </td>
//         <td className="text-right" style={{ paddingTop: "14px" }}>
//           {data?.total_Bal_31_60?.toLocaleString(undefined, {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }) || "0.00"}
//         </td>
//         <td className="text-right" style={{ paddingTop: "14px" }}>
//           {data?.total_Bal_61_90?.toLocaleString(undefined, {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }) || "0.00"}
//         </td>
//         <td className="text-right" style={{ paddingTop: "14px" }}>
//           {data?.total_BalOver90?.toLocaleString(undefined, {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }) || "0.00"}
//         </td>
//         <td className="text-right" style={{ paddingTop: "14px" }}>
//           {data?.total_BalTotal?.toLocaleString(undefined, {
//             minimumFractionDigits: 2,
//             maximumFractionDigits: 2,
//           }) || "0.00"}
//         </td>
//       </tr>
//     ));
//   };

//   return (
//     <Container
//       fluid
//       className="mt-md-2 mt-0 mt-0_9rem overflow-x-auto container-fluid"
//     >
//       <Card className="mt-3 p-3 rounded_md shadow-md enterprise_cardd">
//         <Row>
//           <Col>
//             <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
//               {/* Header Title */}
//               <div className="w-100 text-center text-md-start mb-2 mb-md-0">
//                 <h6 className="text-secondary m-0">Enterprise Dashboard(AR)</h6>
//               </div>

//               {/* Export Button */}
//               <div className="w-100 d-flex justify-content-end export-btn-wrapper">
//                 <DownloadTableExcel
//                   filename="EnterpriseReportAR"
//                   sheet="ReportSheet"
//                   currentTableRef={tableRef.current}
//                 >
//                   <Button className="export-btn-responsive export-btn-mobile-mb">
//                     Export <FaFileDownload className="mx-1" />
//                   </Button>
//                 </DownloadTableExcel>
//               </div>
//             </div>
//           </Col>
//         </Row>
//         {isLoadingEnterPriseAR ? (
//           <Skeleton
//             count={12}
//             style={{ height: "3rem" }}
//             baseColor="#f7f7f7"
//             highlightColor="#D4D4D8"
//             width="100%"
//           />
//         ) : (
//           <div
//             style={{
//               width: "100%",
//               whiteSpace: "nowrap",
//               overflow: "hidden",
//               overflowX: "scroll",
//             }}
//             className="table-scroll-wrapperrr"
//           >
//             <table
//               className="table table-bordered mt-md-3 mt-0 p-3 w-20"
//               ref={tableRef}
//             >
//               <thead style={{ backgroundColor: "#0c4e99" }}>
//                 {renderTableHeader()}
//               </thead>
//               <tbody>
//                 {rowData.length === 0 ? (
//                   <tr>
//                     <td className="text-center">No data present here</td>
//                   </tr>
//                 ) : (
//                   <>{renderTableRows()}</>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </Card>
//     </Container>
//   );
// };

// export default EnterPriseAr;
import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEnterPriseReportAR,
  fetchInsurenceEnterPriseReportAR,
} from "../../../redux/enterPriseslice/EnterPriseSlice";
import Skeleton from "react-loading-skeleton";

const EnterPriseAr = () => {
  const tableRef = useRef(null);
  const [enterpriseRowData, setEnterpriseRowData] = useState([]);
  const [insuranceRowData, setInsuranceRowData] = useState([]);
  const [activeTab, setActiveTab] = useState("enterprise"); // 'enterprise' or 'insurance'

  const dispatch = useDispatch();

  // const { InsurenceArReportData, isLoadingInsurenceArReportData } = useSelector(
  //   (state) => state.practiceIQData
  // );
  const {
    enterPriseARReportData,
    isLoadingEnterPriseAR,
    InsurenceenterPriseARReportData,
    isLoadingInsurenceenEnterPriseAR,
  } = useSelector((state) => state.enterPriseReportSlices);
  // console.log(
  //   "InsurenceenterPriseARReportData",
  //   InsurenceenterPriseARReportData
  // );
  useEffect(() => {
    dispatch(fetchEnterPriseReportAR());
    dispatch(fetchInsurenceEnterPriseReportAR());
  }, []);
  const renderEnterpriseTableHeader = () => {
    return (
      <tr>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Clinic Name
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 0-30
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 31-60
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 61-90
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal Over 90
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Total Bal
        </th>
      </tr>
    );
  };

  // Insurance AR Table Header
  const renderInsuranceTableHeader = () => {
    return (
      <tr>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Clinic Name
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 0-30
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 31-60
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal 61-90
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Bal Over 90
        </th>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Total Bal
        </th>
      </tr>
    );
  };

  useEffect(() => {
    if (enterPriseARReportData && enterPriseARReportData.length > 0) {
      setEnterpriseRowData(enterPriseARReportData);
    } else {
      setEnterpriseRowData([]);
    }
  }, [enterPriseARReportData]);

  useEffect(() => {
    // Handle both possible shapes: array directly or { data: [...] }
    const rawData = Array.isArray(InsurenceenterPriseARReportData)
      ? InsurenceenterPriseARReportData
      : Array.isArray(InsurenceenterPriseARReportData?.data)
      ? InsurenceenterPriseARReportData.data
      : [];

    const cleanedData = rawData.map((item) => {
      const normalize = (val) =>
        typeof val === "string"
          ? parseFloat(val.replace(/,/g, "")) || 0
          : typeof val === "number"
          ? val
          : 0;

      return {
        ...item,
        ins0to30: normalize(item.ins0to30),
        ins30to60: normalize(item.ins30to60),
        ins60to90: normalize(item.ins60to90),
        insOver90: normalize(item.insOver90),
        total: normalize(item.total),
      };
    });

    setInsuranceRowData(cleanedData);
  }, [InsurenceenterPriseARReportData]);

  // Enterprise AR Table Rows
  const renderEnterpriseTableRows = () => {
    return enterpriseRowData?.map((data, index) => (
      <tr key={index}>
        <td
          className="text-right"
          style={{ paddingTop: "14px", fontWeight: "bold" }}
        >
          {data?.clinicName || ""}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_0_30?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_31_60?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_61_90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total_BalOver90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total_BalTotal?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
      </tr>
    ));
  };
  // console.log("insuranceRowData", insuranceRowData);
  // Insurance AR Table Rows
  const renderInsuranceTableRows = () => {
    return insuranceRowData?.map((data, index) => (
      <tr key={index}>
        <td
          className="text-right"
          style={{ paddingTop: "14px", fontWeight: "bold" }}
        >
          {data?.clinicName || ""}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.ins0to30?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.ins30to60?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.ins60to90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.insOver90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-right" style={{ paddingTop: "14px" }}>
          {data?.total?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
      </tr>
    ));
  };

  // Get current data and loading state based on active tab
  const getCurrentData = () => {
    if (activeTab === "enterprise") {
      return {
        data: enterpriseRowData,
        isLoading: isLoadingEnterPriseAR,
        renderHeader: renderEnterpriseTableHeader,
        renderRows: renderEnterpriseTableRows,
        filename: "EnterpriseReportAR",
      };
    } else {
      return {
        data: insuranceRowData,
        isLoading: isLoadingInsurenceenEnterPriseAR,
        renderHeader: renderInsuranceTableHeader,
        renderRows: renderInsuranceTableRows,
        filename: "InsuranceReportAR",
      };
    }
  };

  const currentData = getCurrentData();

  return (
    <Container
      fluid
      className="mt-md-2 mt-0 mt-0_9rem overflow-x-auto container-fluid"
    >
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_cardd">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
              {/* Header Title */}
              <div className="w-100 text-center text-md-start mb-2 mb-md-0">
                <h6 className="text-secondary m-0">
                  {activeTab === "enterprise"
                    ? "Enterprise Dashboard (AR)"
                    : "Enterprise Dashboard (Insurance AR) "}
                </h6>
              </div>

              {/* Export Button */}
              <div className="w-100 d-flex justify-content-end export-btn-wrapper">
                <DownloadTableExcel
                  filename={currentData.filename}
                  sheet="ReportSheet"
                  currentTableRef={tableRef.current}
                >
                  <Button className="export-btn-responsive export-btn-mobile-mb">
                    Export <FaFileDownload className="mx-1" />
                  </Button>
                </DownloadTableExcel>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="d-flex filter_enterPrice mt-3">
              <div className="d-flex enterprise_filter">
                <p className="filter_enterPrice_title">Group by</p>
                <div className="filter_enterPrice_btnContainer mb-1">
                  <div
                    onClick={() => setActiveTab("enterprise")}
                    className={`filter_enterPrice_btnContainer_left ${
                      activeTab === "enterprise" ? "active" : ""
                    }`}
                  >
                    <p className="m-0 p-0">Enterprise AR</p>
                  </div>
                  <div
                    onClick={() => setActiveTab("insurance")}
                    className={`filter_enterPrice_btnContainer_right ${
                      activeTab === "insurance" ? "active" : ""
                    }`}
                  >
                    <p className="m-0 p-0">Insurance AR</p>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {currentData.isLoading ? (
          <Skeleton
            count={12}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        ) : (
          <div
            style={{
              width: "100%",
              whiteSpace: "nowrap",
              overflow: "hidden",
              overflowX: "scroll",
            }}
            className="table-scroll-wrapperrr"
          >
            <table
              className="table table-bordered mt-md-3 mt-0 p-3 w-20"
              ref={tableRef}
            >
              <thead style={{ backgroundColor: "#0c4e99" }}>
                {currentData.renderHeader()}
              </thead>
              <tbody>
                {currentData.data.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No data present here
                    </td>
                  </tr>
                ) : (
                  <>{currentData.renderRows()}</>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </Container>
  );
};

export default EnterPriseAr;
