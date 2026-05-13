import React from "react";
import { Modal } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const PatientFinderHelpModal = ({ show, onClose }) => {
  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      size="lg"
      dialogClassName="custom-help-modal"
    >
      <Modal.Header
        style={{
          backgroundColor: "#dbeeff",
          borderBottom: "1px solid #ccc",
        }}
      >
        <Modal.Title>Help</Modal.Title>

        <MdClose
          onClick={onClose}
          style={{
            cursor: "pointer",
            fontSize: "1rem",
          }}
          title="Close"
        />
      </Modal.Header>

      <Modal.Body
        style={{
          maxHeight: "600px",
          overflowY: "auto",
          padding: "15px",
        }}
      >
        <h5>Patient Finder – Help Guide</h5>

        <strong>Description:</strong>
        <div style={{ marginTop: "8px" }}>
          The Patient Finder screen helps locate patients using demographic,
          insurance, visit history, and module-based filters. This tool allows
          users to quickly identify patients matching specific business and
          operational criteria.
        </div>

        <div style={{ marginTop: "16px" }}>
          <strong>Module:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Module dropdown to select a RevenueIQ workflow or report type.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Available modules may include:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Recall</li>
          <li>Treatment</li>
          <li>Reactivation</li>
          <li>Cancelled Appt</li>
          <li>Pre-Appts</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          The selected module determines how patients are filtered and displayed
          throughout the system.
        </div>

        <div style={{ marginTop: "16px" }}>
          <strong>Status:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Status dropdown to filter patients by patient status.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Examples:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Active</li>
          <li>Inactive</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          Only patients matching the selected status will be included in the
          search results.
        </div>

        <div style={{ marginTop: "16px" }}>
          <strong>Gender:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Gender dropdown to filter patients by gender.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Examples:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Male</li>
          <li>Female</li>
          <li>Unknown</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          If no gender is selected, all genders are included.
        </div>

        <div style={{ marginTop: "16px" }}>
          <strong>Insurance:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Insurance dropdown to filter patients by insurance carrier.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Available options:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>No Insurance</li>
          <li>Select All</li>
          <li>Specific insurance carriers</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          <strong>Behavior:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>
            <strong>No Insurance:</strong> Returns patients whose appointments
            are associated with no insurance.
          </li>

          <li>
            <strong>Select All:</strong> Returns patients with and without
            insurance carriers.
          </li>

          <li>
            <strong>Specific Carrier:</strong> Returns only patients associated
            with the selected insurance carrier.
          </li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Last Visit:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Last Visit filter to search patients based on visit history.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>The system calculates:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Last completed appointment before today</li>
          <li>Next future scheduled appointment</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          Broken appointments are excluded from visit calculations.
        </div>

        <div style={{ marginTop: "16px" }}>
          <strong>Age:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Age slider to filter patients by age range.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Behavior:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Minimum age controls the youngest allowed patients.</li>

          <li>Maximum age controls the oldest allowed patients.</li>
        </ul>

        <div style={{ marginTop: "8px" }}>
          <strong>If age is set to:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>0 to 100: All ages are included.</li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Tags:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>
          Use the Tags dropdown to filter patients by assigned tags.
        </div>

        <div style={{ marginTop: "8px" }}>
          <strong>Examples:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>appointment booked</li>
          <li>ai_replying</li>
          <li>bad email</li>
          <li>pending meadowbrook</li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Patient Finder Logic:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Filters patients by demographic and insurance criteria.</li>

          <li>
            Calculates Last Visit from completed appointments before today.
          </li>

          <li>Calculates Next Regular from future scheduled appointments.</li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Insurance Logic:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>
            <strong>Select All / NULL Carrier:</strong> Returns all matching
            patients.
          </li>

          <li>
            <strong>No Insurance:</strong> Returns only patients whose
            appointments have InsuranceID = 0.
          </li>

          <li>
            <strong>Specific Insurance Carrier:</strong> Returns only patients
            associated with the selected insurance carrier.
          </li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Results:</strong>
        </div>

        <div style={{ marginTop: "8px" }}>The results grid may display:</div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Patient Name</li>
          <li>First Visit</li>
          <li>Birthdate</li>
          <li>Last Visit</li>
          <li>Next Regular Appointment</li>
        </ul>

        <div style={{ marginTop: "16px" }}>
          <strong>Notes:</strong>
        </div>

        <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
          <li>Broken appointments are excluded from visit calculations.</li>

          <li>Patients may appear only once in the results grid.</li>

          <li>
            Insurance filtering is based on appointment insurance mapping.
          </li>

          <li>
            Future scheduled appointments are used for Next Regular
            calculations.
          </li>

          <li>Exported results include all currently filtered records.</li>
        </ul>
      </Modal.Body>
    </Modal>
  );
};

export default PatientFinderHelpModal;
