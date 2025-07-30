import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchEnterPriseReportAR } from "../../../redux/enterPriseslice/EnterPriseSlice";
import Skeleton from "react-loading-skeleton";
const EnterPriseAr = () => {
  const tableRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const dispatch = useDispatch();
  const { enterPriseARReportData, isLoadingEnterPriseAR } = useSelector(
    (state) => state.enterPriseReportSlices
  );
  useEffect(() => {
    dispatch(fetchEnterPriseReportAR());
  }, []);
  // console.log("enterPriseARReportData", enterPriseARReportData);
  const renderTableHeader = () => {
    return (
      <tr>
        <th
          className="text-center text-white"
          style={{ padding: "10px 73px", backgroundColor: "#0c4e99" }}
        >
          Clinics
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
      setRowData(enterPriseARReportData);
    } else {
      setRowData([]);
    }
  }, [enterPriseARReportData]);
  const renderTableRows = () => {
    return rowData?.map((data, index) => (
      <tr key={index}>
        <td
          className="text-center"
          style={{ paddingTop: "14px", fontWeight: "bold" }}
        >
          {data?.clinicName || ""}
        </td>
        <td className="text-center" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_0_30?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-center" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_31_60?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-center" style={{ paddingTop: "14px" }}>
          {data?.total_Bal_61_90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-center" style={{ paddingTop: "14px" }}>
          {data?.total_BalOver90?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
        <td className="text-center" style={{ paddingTop: "14px" }}>
          {data?.total_BalTotal?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </td>
      </tr>
    ));
  };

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
                <h6 className="text-secondary m-0">Enterprise Dashboard(AR)</h6>
              </div>

              {/* Export Button */}
              <div className="w-100 d-flex justify-content-end export-btn-wrapper">
                <DownloadTableExcel
                  filename="EnterpriseReportAR"
                  sheet="ReportSheet"
                  currentTableRef={tableRef.current}
                >
                  <Button className="export-btn-responsive export-btn-mobile-mb">
                    Export <FaFileDownload className="mx-1" />
                  </Button>
                </DownloadTableExcel>
              </div>
            </div>
          </Col>
        </Row>
        {isLoadingEnterPriseAR ? (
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
                {renderTableHeader()}
              </thead>
              <tbody>
                {rowData.length === 0 ? (
                  <tr>
                    <td className="text-center">No data present here</td>
                  </tr>
                ) : (
                  <>{renderTableRows()}</>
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
