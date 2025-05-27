import React, { useRef, useState } from "react";
import { useContext } from "react";
import { Button, Modal } from "react-bootstrap";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { toast } from "react-toastify";
import logo from "../../../../assets/img/logo/logo-1.png";
const PatientEliModal = ({
  patientEliModalOpen,
  setPatientEliModalOpen,
  checkEligibility,
  setCheckEligibility,
  patId,
}) => {
  const report = useRef();
  const { inputFields } = useContext(Context);
  const [sendLoading, setSendLoading] = useState(false);
  // /api/Insurance/GetEligibilityPdf
  // console.log('checkEligibility', checkEligibility)
  const sendToOPD = async () => {
    setSendLoading(true);
    try {
      const content = report.current;
      const formData = new FormData();
      formData.append("Source", content.innerHTML.replace(/\n/g, ""));
      formData.append("clinicid", inputFields); // Ensure inputFields is correctly defined and accessible
      formData.append("patientid", patId); // Ensure patId is also correctly defined and accessible

      const response = await axiosInstance.post(
        "/api/Insurance/GetEligibilityPdf",
        formData
      );

      // console.log("Response Data:", response.data);
      if (response.data.status.isSuccess === true) {
        openFile(response.data.data);
        toast.success("Sent To OPD", {
          position: "top-right",
        });
      } else {
        toast.error("Failed to send to OPD", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("API Call Failed:", error);
      toast.error("An Error Occured", {
        position: "top-right",
      });
    } finally {
      setSendLoading(false);
    }
  };

  const openFile = (base64Data) => {
    // Convert the Base64 string to a Blob
    const blob = base64ToBlob(base64Data);

    // Create a URL for the Blob
    const blobUrl = URL.createObjectURL(blob);

    // Create a link element
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `Eligibility_Report_${new Date().toISOString()}.pdf`; // name for the downloaded file
    document.body.appendChild(link);
    link.click(); // Programmatically trigger the download
    document.body.removeChild(link); // Cleanup
  };

  // Helper function to convert a Base64 string to a Blob
  const base64ToBlob = (base64) => {
    const binaryString = window.atob(base64); // Decode base64 format
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return new Blob([bytes], { type: "application/pdf" });
  };

  return (
    <Modal
      size="xl"
      show={patientEliModalOpen}
      onHide={() => {
        setCheckEligibility({});
        setPatientEliModalOpen(false);
      }}
      className=""
      centered
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Body style={{ padding: "1rem 1rem" }}>
        <div className="checkEli" ref={report}>
          <div className="logo_container">
            <img src={logo} alt="logo" width="300px" />
          </div>
          <form className="patient-data">
            <div className="rows">
              <div className="head head_row">
                <h3>Patient Information</h3>
                <hr />
                <p>
                  <strong>First Name &nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.firstName}
                </p>
                <p>
                  <strong>Last Name&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.lastName}
                </p>
                <p>
                  <strong>Date of Birth&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.dateOfBirth}
                </p>
                <p>
                  <strong>Gender&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.gender}
                </p>
                <p>
                  <strong>Address 1&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.address.address1}
                </p>
                <p>
                  <strong>Address 2&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.address.address2}
                </p>
                <p>
                  <strong>City&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.address.city}
                </p>
                <p>
                  <strong>State&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.address.state}
                </p>
                <p>
                  <strong>Zip Code&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.patient.address.zipCode}
                </p>
              </div>
              <div className="head head_row">
                <h3>Subscriber Information</h3>
                <hr />
                <p>
                  <strong>First Name&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.subscriber.firstName}
                </p>
                <p>
                  <strong>Last Name&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.subscriber.lastName}
                </p>
                <p>
                  <strong>Date of Birth&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.subscriber.dateOfBirth}
                </p>
                <p>
                  <strong>Gender&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.subscriber.gender}
                </p>
              </div>
            </div>
            <div className="rows">
              <div className="head head_row">
                <h3>Payer Information</h3>
                <hr />
                <p>
                  <strong>Payer Name&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.payer.name}
                </p>
                <p>
                  <strong>Payer Id&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.payer.id}
                </p>
              </div>
              <div className="head head_row">
                <h3>Plan Information</h3>
                <hr />
                <p>
                  <strong>Group Number&nbsp; :</strong> &nbsp;{" "}
                  {checkEligibility?.response?.subscriber.plan.groupNumber}
                </p>
                <p>
                  <strong>Group Name&nbsp; :</strong> &nbsp;
                  {checkEligibility?.response?.subscriber.plan.groupName}
                </p>
                <p>
                  <strong>Subscriber ID&nbsp; :</strong> &nbsp;{" "}
                  {checkEligibility?.response?.subscriber.plan.subscriberId}
                </p>
                <p>
                  <strong>Coverage Indicator&nbsp; :</strong> &nbsp;{" "}
                  {
                    checkEligibility?.response?.subscriber.plan
                      .coverageIndicator
                  }
                </p>
                <p>
                  <strong>Effective Date From&nbsp; :</strong> &nbsp;{" "}
                  {
                    checkEligibility?.response?.subscriber.plan
                      .effectiveDateFrom
                  }
                </p>
              </div>
            </div>
            <br />
            <div className="head">
              <h3>Coinsurance Information</h3>
              <hr />
            </div>
            {/* {checkEligibility?.response?.coInsurance} */}

            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Service Type</th>
                  <th>Network</th>
                  <th>Coverage Level</th>
                  <th>Percent</th>
                  <th>Insurance Type</th>
                  <th>Message</th>
                  <th>Code</th>
                  <th>Authorization Required</th>
                </tr>
              </thead>
              <tbody>
                {checkEligibility?.response?.coInsurance?.map((x, id) => {
                  return (
                    <tr key={id}>
                      <td>{x.serviceType}</td>
                      <td>{x.network}</td>
                      <td>{x.coverageLevel}</td>
                      <td>{x.percent}</td>
                      <td>{x.insuranceType}</td>
                      <td>{x.message}</td>
                      <td>{x.code}</td>
                      <td>{x.authorizationRequired}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <br />
            <br />
            <div className="head">
              <h3>Active Coverage Information</h3>
              <hr />
            </div>
            {/* {checkEligibility?.response?.activeCoverage} */}

            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Service Type</th>
                  <th>Plan Coverage Description</th>
                  <th>Insurance Type</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {checkEligibility?.response?.activeCoverage?.map((x, id) => {
                  return (
                    <tr key={id}>
                      <td>{x.serviceType}</td>
                      <td>{x.planCoverageDescription}</td>
                      <td>{x.insuranceType}</td>
                      <td>{x.message}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <br />
            <br />
            <div className="head">
              <h3>Not Covered Information</h3>
              <hr />
            </div>
            {/* {checkEligibility?.response?.notCovered} */}

            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Service Type</th>
                  <th>Network</th>
                  <th>Coverage Level</th>
                  <th>Insurance Type</th>
                </tr>
              </thead>
              <tbody>
                {checkEligibility?.response?.notCovered?.map((x, id) => {
                  return (
                    <tr key={id}>
                      <td>{x.serviceType}</td>
                      <td>{x.network}</td>
                      <td>{x.coverageLevel}</td>
                      <td>{x.insuranceType}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <br />
            <br />
            <div className="head">
              <h3>Deductible Information</h3>
              <hr />
            </div>
            {/* {checkEligibility?.response?.deductible} */}

            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Service Type</th>
                  <th>Network</th>
                  <th>Coverage Level</th>
                  <th>Plan Period</th>
                  <th>Amount</th>
                  <th>Insurance Type</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {checkEligibility?.response?.deductible?.map((x, id) => {
                  return (
                    <tr key={id}>
                      <td>{x.serviceType}</td>
                      <td>{x.network}</td>
                      <td>{x.coverageLevel}</td>
                      <td>{x.planPeriod}</td>
                      <td>{x.amount}</td>
                      <td>{x.insuranceType}</td>
                      <td>{x.message}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <br />
            <br />
            <div className="head">
              <h3>Limitation and Maximum Information</h3>
              <hr />
            </div>
            {/* {checkEligibility?.response?.limitationAndMaximum} */}

            <table style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th>Service Type</th>
                  <th>Network</th>
                  <th>Coverage Level</th>
                  <th>Plan Period</th>
                  <th>Amount</th>
                  <th>Insurance Type</th>
                </tr>
              </thead>
              <tbody>
                {checkEligibility?.response?.limitationAndMaximum?.map(
                  (x, id) => {
                    return (
                      <tr key={id}>
                        <td>{x.serviceType}</td>
                        <td>{x.network}</td>
                        <td>{x.coverageLevel}</td>
                        <td>{x.planPeriod}</td>
                        <td>{x.amount}</td>
                        <td>{x.insuranceType}</td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </form>
        </div>
      </Modal.Body>
      <Modal.Footer style={{ padding: "0.75rem 1rem" }}>
        {/* <Button onClick={printDocument}>Download as PDF</Button> */}
        <Button onClick={() => sendToOPD()}>
          {sendLoading ? (
            <>
              Sending <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
            </>
          ) : (
            <> Send to OPD</>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PatientEliModal;
