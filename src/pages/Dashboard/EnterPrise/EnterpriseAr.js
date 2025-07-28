import React, { useRef } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
const EnterPriseAr = () => {
  const tableRef = useRef(null);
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
                  filename="EnterpriseReport"
                  sheet="ReportSheet"
                  currentTableRef={tableRef.current}
                >
                  <Button className="export-btn-responsive">
                    Export <FaFileDownload className="mx-1" />
                  </Button>
                </DownloadTableExcel>
              </div>
            </div>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default EnterPriseAr;
