import React, { useContext, useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchtagDetails } from "../../../redux/enterPriseslice/EnterPriseSlice";
import Skeleton from "react-loading-skeleton";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import moment from "moment";
const TagPerformence = () => {
  const tableRef = useRef(null);
  const dispatch = useDispatch();
  const { startDate, endDate, setDefaultDate } = useContext(Context);
  const { tagDetailsData, isLoadingtagDetails } = useSelector(
    (state) => state.enterPriseReportSlices
  );
  useEffect(() => {
    if (window.location.pathname === "/dashboard/Tag-Performance") {
      const start = moment().tz("America/Menominee").startOf("year");
      const end = moment().tz("America/Menominee");

      setDefaultDate([start, end]);

      dispatch(
        fetchtagDetails({
          startDate: start.format("YYYY-MM-DD"),
          endDate: end.format("YYYY-MM-DD"),
        })
      );
    }
  }, [dispatch, setDefaultDate]);

  const renderEnterpriseTableHeader = () => {
    return (
      <tr>
        <th className="text-center" style={{ padding: "10px 73px" }}>
          User Name
        </th>
        {/* <th className="text-center " style={{ padding: "10px 73px" }}>
          User Name
        </th> */}
        <th className="text-center " style={{ padding: "10px 73px" }}>
          # Tags Assigned
        </th>
        <th className="text-center " style={{ padding: "10px 73px" }}>
          Last Assigned On
        </th>
      </tr>
    );
  };

  const renderEnterpriseTableRows = () => {
    // Group data by clinicName
    const groupedData = tagDetailsData?.reduce((acc, item) => {
      const { clinicName } = item;
      if (!acc[clinicName]) acc[clinicName] = [];
      acc[clinicName].push(item);
      return acc;
    }, {});

    return Object.entries(groupedData)?.map(([clinicName, users]) => (
      <React.Fragment key={clinicName}>
        {/* Clinic name row (single full-width row) */}
        <tr>
          <td
            className=" align-middle fw-bold test-white"
            colSpan={4}
            style={{
              color: "white",
              padding: "14px 20px",
              backgroundColor: "#1e63b3ff",
            }}
          >
            {clinicName}
          </td>
        </tr>

        {/* Users under that clinic */}
        {users.map((data, index) => (
          <tr key={`${clinicName}-${index}`}>
            <td className="text-center" style={{ paddingTop: "14px" }}>
              {data?.userName || ""}
            </td>

            <td className="text-center" style={{ paddingTop: "14px" }}>
              {data?.totalTags || 0}
            </td>

            <td className="text-center" style={{ paddingTop: "14px" }}>
              {data?.lastAssignedOn
                ? new Date(data.lastAssignedOn).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                : "N/A"}
            </td>
          </tr>
        ))}
      </React.Fragment>
    ));
  };

  return (
    <Container
      fluid
      className="mt-md-2 mt-0 mt-0_9rem overflow-x-auto container-fluid"
    >
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_cardd">
        {/* Card Container */}

        {/* Filter + Status */}
        <div className="m-2 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
          <div className="w-100 w-md-auto">
            <FilterDashboard />
          </div>
          {/* Export Button */}
          <div className="w-100 d-flex justify-content-end export-btn-wrapper">
            <DownloadTableExcel
              filename="TagPerformanceReport"
              sheet="ReportSheet"
              currentTableRef={tableRef.current}
            >
              <Button className="export-btn-responsive export-btn-mobile-mb">
                Export <FaFileDownload className="mx-1" />
              </Button>
            </DownloadTableExcel>
          </div>
        </div>

        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
              {/* Header Title */}
              <div className="w-100 text-center text-md-start mb-2 mb-md-0">
                <h6 className="text-secondary m-0">
                  Tag Performance - Enterprise
                </h6>
              </div>
            </div>
          </Col>
        </Row>

        {isLoadingtagDetails ? (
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
                {renderEnterpriseTableHeader()}
              </thead>
              <tbody>
                {!tagDetailsData || tagDetailsData.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No data present here
                    </td>
                  </tr>
                ) : (
                  <>{renderEnterpriseTableRows()}</>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </Container>
  );
};

export default TagPerformence;
