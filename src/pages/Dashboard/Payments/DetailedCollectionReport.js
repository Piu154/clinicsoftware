import React, { useContext, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const DetailedCollectionReport = ({
  setShowModal,
  showModal,
  selectedRowData,
  setSelectedRowData,
}) => {
  const dispatch = useDispatch();
  const {
    setPatientInputFields,
    setInputFields,
    startDate,
    endDate,
    inputFields,
  } = useContext(Context);

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [activeTab, setActiveTab] = useState("Tab1");

  const showPatient = (row) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(row?.patientId);
    setActiveTab("Tab5");
  };

  const closeModal = () => {
    setInputFields(66);
    setShowModal(false);
  };

  const columns = useMemo(
    () => [
      {
        key: "patientName",
        label: "Patient Name",
        type: "text",
        width: "45%",
        onClick: showPatient,
      },
      {
        key: "amount",
        label: "Collection Amount",
        type: "currency",
        width: "30%",
      },
      { key: "createdOn", label: "Created On", type: "date", width: "25%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <StandardDataModal
      show={showModal}
      onHide={closeModal}
      title={`${selectedRowData?.providerName || ""} - Collection Details`}
      columns={columns}
      rows={selectedRowData?.totalcollectionsDetails || []}
      dateFormat="MM-DD-YYYY"
      countLabel={["collection", "collections"]}
      emptyText="No details available for this provider."
      exportFileName="AssignedollectionsInSalesReport.csv"
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Detailed Collection Excel exported :  ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => row.id ?? i}
    >
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpd={false}
      />
    </StandardDataModal>
  );
};

export default DetailedCollectionReport;
