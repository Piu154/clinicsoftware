import React, { useContext, useMemo, useState } from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";

const DetailedSaleseport = ({
  setShowModal,
  showModal,
  selectedRowData,
  setSelectedRowData,
}) => {
  const { setPatientInputFields, setInputFields } = useContext(Context);

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [activeTab, setActiveTab] = useState("Tab1");

  const showPatientPlan = (row) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(row?.patientId);
    setActiveTab("Tab3");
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
        width: "25%",
        onClick: showPatientPlan,
      },
      { key: "plan", label: "Plan Name", type: "text", width: "40%" },
      { key: "amount", label: "$ Amount", type: "currency", width: "17%" },
      { key: "createdOn", label: "Created On", type: "date", width: "18%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <StandardDataModal
      show={showModal}
      onHide={closeModal}
      title={`${selectedRowData?.providerName || ""} - Patient Treatment Plan`}
      columns={columns}
      rows={selectedRowData?.details || []}
      dateFormat="MM-DD-YYYY"
      countLabel={["plan", "plans"]}
      emptyText="No details available for this provider."
      exportFileName="AssignedPlanInSalesReport.csv"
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

export default DetailedSaleseport;