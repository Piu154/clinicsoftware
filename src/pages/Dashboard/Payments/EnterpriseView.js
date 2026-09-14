import React, {
  useContext,
  useState,
  useMemo,
} from "react";

import FilterDashboard from "../dashboardHome/FilterDashboard";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { Context } from "../../../components/common/AppCentralisedDataStore";

import { Modal } from "react-bootstrap";

import { Table } from "antd";

import {
  fetchAdminListReportDetail,
} from "../../../redux/AdminReportSlice/AdminReportSlice";

import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";

import moment from "moment";

const { Summary } = Table;



const EMPTY_BUCKET = {
  totalPatients: 0,
  totalProcFee: 0,

  scheduled: 0,
  scheduledProcFee: 0,

  completed: 0,
  completedProcFee: 0,

  cancelledBroken: 0,
  cancelledBrokenProcFee: 0,
};



const sumBuckets = (a = {}, b = {}) => ({
  totalPatients:
    (a.totalPatients || 0) +
    (b.totalPatients || 0),

  totalProcFee:
    (a.totalProcFee || 0) +
    (b.totalProcFee || 0),

  scheduled:
    (a.scheduled || 0) +
    (b.scheduled || 0),

  scheduledProcFee:
    (a.scheduledProcFee || 0) +
    (b.scheduledProcFee || 0),

  completed:
    (a.completed || 0) +
    (b.completed || 0),

  completedProcFee:
    (a.completedProcFee || 0) +
    (b.completedProcFee || 0),

  cancelledBroken:
    (a.cancelledBroken || 0) +
    (b.cancelledBroken || 0),

  cancelledBrokenProcFee:
    (a.cancelledBrokenProcFee || 0) +
    (b.cancelledBrokenProcFee || 0),
});


const STATUS_API_MAP = {
  totalPatients: "total",
  scheduled: "scheduled",
  completed: "completed",
  cancelledBroken: "cancelled",
};

const STATUS_LABEL_MAP = {
  totalPatients: "Total",
  scheduled: "Scheduled",
  completed: "Completed",
  cancelledBroken: "Cancelled",
};



const TYPE_API_MAP = {
  new: "new",
  existing: "existing",
};



const EnterPriseViewReport = () => {
  const dispatch = useDispatch();

 

  const {
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);



  const {
    enterpriseViewData = [],
    isLoadingenterpriseView,
  } = useSelector(
    (state) => state.enterpriseViewSlices
  );


  const {
    adminListReportDetailsData = [],
    isLoadingadminListReportDetails,
  } = useSelector(
    (state) => state.AdminReport
  );


  const [
    searchPatientOverviewModal,
    setSearchPatientOverviewModal,
  ] = useState(false);

  const [
    activeTab,
    setActiveTab,
  ] = useState("Tab2");


  const [
    showDetailModal,
    setShowDetailModal,
  ] = useState(false);

  const [
    modalTitle,
    setModalTitle,
  ] = useState("");


  const grandTotals = useMemo(() => {
    if (
      !enterpriseViewData ||
      enterpriseViewData.length === 0
    ) {
      return {
        newPatients: {
          ...EMPTY_BUCKET,
        },

        existingPatients: {
          ...EMPTY_BUCKET,
        },

        total: {
          ...EMPTY_BUCKET,
        },
      };
    }

    return enterpriseViewData.reduce(
      (acc, clinic) => ({
        newPatients: sumBuckets(
          acc.newPatients,
          clinic.newPatients
        ),

        existingPatients: sumBuckets(
          acc.existingPatients,
          clinic.existingPatients
        ),

        total: sumBuckets(
          acc.total,
          clinic.total
        ),
      }),

      {
        newPatients: {
          ...EMPTY_BUCKET,
        },

        existingPatients: {
          ...EMPTY_BUCKET,
        },

        total: {
          ...EMPTY_BUCKET,
        },
      }
    );
  }, [enterpriseViewData]);



  const fmtMoney = (value) =>
    `$${Number(value || 0).toLocaleString(
      undefined,
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;



  const openDetailModal = (
    clinicId,
    typeKey,
    statusKey,
    label,
    count
  ) => {
    /* Prevent modal for 0 */
    if (!Number(count || 0)) {
      return;
    }


    const type =
      TYPE_API_MAP[typeKey];

    const status =
      STATUS_API_MAP[statusKey];


    if (!clinicId) {
      console.error(
        "Clinic ID is missing"
      );
      return;
    }


    if (!type) {
      console.error(
        "Invalid type:",
        typeKey
      );
      return;
    }

    if (!status) {
      console.error(
        "Invalid status:",
        statusKey
      );
      return;
    }


    setModalTitle(
      `${label} — ${STATUS_LABEL_MAP[statusKey]}`
    );


    setShowDetailModal(true);


    dispatch(
      fetchAdminListReportDetail({
        inputFields: clinicId,
        type,
        status,
        startDate,
        endDate,
      })
    );
  };


  const ClickableCount = ({
    clinicId,
    clinicName,
    typeKey,
    statusKey,
    count,
    procFee,
  }) => {
    const isClickable =
      Number(count || 0) > 0;

    return (
      <div>
        <div
          onClick={() => {
            if (!isClickable) {
              return;
            }

            openDetailModal(
              clinicId,
              typeKey,
              statusKey,
              clinicName,
              count
            );
          }}
          style={{
            cursor: isClickable
              ? "pointer"
              : "default",

            color: isClickable
              ? "#00cbe6"
              : "inherit",

            fontWeight: 500,

            textDecoration: isClickable
              ? ""
              : "none",
          }}
        >
          {count || 0}
        </div>

        <div
          style={{
            fontSize: 11,
            color: "#9ca3af",
          }}
        >
          {fmtMoney(procFee)}
        </div>
      </div>
    );
  };



  const SummaryCount = ({
    count,
    procFee,
  }) => (
    <div>
      <div
        style={{
          fontWeight: 700,
          color: "#21252c",
        }}
      >
        {count || 0}
      </div>

      <div
        style={{
          fontSize: 11,
          color: "#9ca3af",
        }}
      >
        {fmtMoney(procFee)}
      </div>
    </div>
  );



  const GROUP_STYLE = {
    newPatients: {
      bg: "#e0f7fa",
      color: "#00838f",
      label: "New Patients Total",
    },

    existingPatients: {
      bg: "#e8f5e9",
      color: "#2e7d32",
      label: "Existing Patients Total",
    },

    grandTotal: {
      bg: "#fff8e1",
      color: "#b28900",
      label: "Grand Total",
    },
  };



  const clinicColumns = [


    {
      title: "Clinic",
      dataIndex: "clinicName",
      key: "clinicName",
      align: "center",

      render: (name) => (
        <strong
          style={{
            fontSize: "12px",
          }}
        >
          {name}
        </strong>
      ),
    },


    {
      title: "New Patients",
      key: "newPatientsGroup",
      align: "center",

      onHeaderCell: () => ({
        style: {
          background:
            GROUP_STYLE.newPatients.bg,

          color:
            GROUP_STYLE.newPatients.color,

          fontWeight: 600,
        },
      }),

      children: [
   

        {
          title: "Scheduled",
          key: "newScheduled",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — New Patients`}
              typeKey="new"
              statusKey="scheduled"
              count={
                row.newPatients?.scheduled
              }
              procFee={
                row.newPatients
                  ?.scheduledProcFee
              }
            />
          ),
        },

 

        {
          title: "Completed",
          key: "newCompleted",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — New Patients`}
              typeKey="new"
              statusKey="completed"
              count={
                row.newPatients?.completed
              }
              procFee={
                row.newPatients
                  ?.completedProcFee
              }
            />
          ),
        },

   
        {
          title: "Cancelled",
          key: "newCancelled",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — New Patients`}
              typeKey="new"
              statusKey="cancelledBroken"
              count={
                row.newPatients
                  ?.cancelledBroken
              }
              procFee={
                row.newPatients
                  ?.cancelledBrokenProcFee
              }
            />
          ),
        },
      ],
    },


    {
      title: "Existing Patients",
      key: "existingPatientsGroup",
      align: "center",

      onHeaderCell: () => ({
        style: {
          background:
            GROUP_STYLE.existingPatients.bg,

          color:
            GROUP_STYLE.existingPatients.color,

          fontWeight: 600,
        },
      }),

      children: [

        {
          title: "Scheduled",
          key: "existingScheduled",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — Existing Patients`}
              typeKey="existing"
              statusKey="scheduled"
              count={
                row.existingPatients
                  ?.scheduled
              }
              procFee={
                row.existingPatients
                  ?.scheduledProcFee
              }
            />
          ),
        },



        {
          title: "Completed",
          key: "existingCompleted",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — Existing Patients`}
              typeKey="existing"
              statusKey="completed"
              count={
                row.existingPatients
                  ?.completed
              }
              procFee={
                row.existingPatients
                  ?.completedProcFee
              }
            />
          ),
        },


        {
          title: "Cancelled",
          key: "existingCancelled",
          align: "center",

          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={`${row.clinicName} — Existing Patients`}
              typeKey="existing"
              statusKey="cancelledBroken"
              count={
                row.existingPatients
                  ?.cancelledBroken
              }
              procFee={
                row.existingPatients
                  ?.cancelledBrokenProcFee
              }
            />
          ),
        },
      ],
    },

 

    {
      title: "Grand Total",
      key: "grandTotalGroup",
      align: "center",

      onHeaderCell: () => ({
        style: {
          background:
            GROUP_STYLE.grandTotal.bg,

          color:
            GROUP_STYLE.grandTotal.color,

          fontWeight: 600,
        },
      }),

      children: [


        {
          title: "Scheduled",
          key: "totalScheduled",
          align: "center",

          render: (_, row) => (
            <SummaryCount
              count={
                row.total?.scheduled
              }
              procFee={
                row.total
                  ?.scheduledProcFee
              }
            />
          ),
        },

   

        {
          title: "Completed",
          key: "totalCompleted",
          align: "center",

          render: (_, row) => (
            <SummaryCount
              count={
                row.total?.completed
              }
              procFee={
                row.total
                  ?.completedProcFee
              }
            />
          ),
        },


        {
          title: "Cancelled",
          key: "totalCancelled",
          align: "center",

          render: (_, row) => (
            <SummaryCount
              count={
                row.total
                  ?.cancelledBroken
              }
              procFee={
                row.total
                  ?.cancelledBrokenProcFee
              }
            />
          ),
        },

    

        {
          title: "Total",
          key: "totalPatients",
          align: "center",

          render: (_, row) => (
            <SummaryCount
              count={
                row.total?.totalPatients
              }
              procFee={
                row.total?.totalProcFee
              }
            />
          ),
        },
      ],
    },
  ];


  const showModal = (data) => {
    setSearchPatientOverviewModal(true);

    setPatientInputFields(
      data?.patientId || data?.id
    );

    setActiveTab("Tab2");
  };


  const detailColumns = [


    {
      title: "Patient Name",
      dataIndex: "patientName",
      key: "patientName",

      render: (name, record) => (
        <span
          className="cursors head_td"
          style={{
            color: "#00cbe6",
            fontWeight: 500,
            cursor: "pointer",
          }}
          onClick={() => showModal(record)}
        >
          {name || "-"}
        </span>
      ),
    },



    {
      title: "Appointment Date",
      dataIndex: "startTime",
      key: "startTime",

      render: (value) =>
        value
          ? moment(value).format(
              "MM/DD/YYYY"
            )
          : "-",
    },

    

    {
      title: "Status",
      dataIndex: "status",
      key: "status",

      render: (value) =>
        value || "-",
    },

  

    {
      title: "Procedure Fee",
      dataIndex: "totalProcFee",
      key: "totalProcFee",
      align: "right",

      render: (value) =>
        fmtMoney(value),
    },
  ];



  const renderGrandTotalSummary = () => (
    <Summary fixed>

     
      <Summary.Row>

        <Summary.Cell
          index={0}
          align="center"
        />

        {/* NEW PATIENTS */}

        <Summary.Cell
          index={1}
          colSpan={3}
          align="center"
        >
          <span
            style={{
              display: "block",
              background:
                GROUP_STYLE.newPatients.bg,
              fontWeight: 600,
              fontSize: 11,
              color:
                GROUP_STYLE.newPatients.color,
              padding: "4px 0",
              borderRadius: 4,
            }}
          >
            {
              GROUP_STYLE.newPatients
                .label
            }
          </span>
        </Summary.Cell>

        {/* EXISTING PATIENTS */}

        <Summary.Cell
          index={4}
          colSpan={3}
          align="center"
        >
          <span
            style={{
              display: "block",
              background:
                GROUP_STYLE.existingPatients.bg,
              fontWeight: 600,
              fontSize: 11,
              color:
                GROUP_STYLE.existingPatients.color,
              padding: "4px 0",
              borderRadius: 4,
            }}
          >
            {
              GROUP_STYLE
                .existingPatients
                .label
            }
          </span>
        </Summary.Cell>

        {/* GRAND TOTAL */}

        <Summary.Cell
          index={7}
          colSpan={4}
          align="center"
        >
          <span
            style={{
              display: "block",
              background:
                GROUP_STYLE.grandTotal.bg,
              fontWeight: 600,
              fontSize: 11,
              color:
                GROUP_STYLE.grandTotal.color,
              padding: "4px 0",
              borderRadius: 4,
            }}
          >
            {
              GROUP_STYLE.grandTotal
                .label
            }
          </span>
        </Summary.Cell>

      </Summary.Row>


      <Summary.Row>

        {/* CLINIC */}

        <Summary.Cell
          index={0}
          align="center"
        >
          <strong
            style={{
              fontSize: "12px",
            }}
          >
            Total
          </strong>
        </Summary.Cell>

    

        <Summary.Cell
          index={1}
          align="center"
          style={{
            background:
              GROUP_STYLE.newPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .newPatients
                .scheduled
            }
            procFee={
              grandTotals
                .newPatients
                .scheduledProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={2}
          align="center"
          style={{
            background:
              GROUP_STYLE.newPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .newPatients
                .completed
            }
            procFee={
              grandTotals
                .newPatients
                .completedProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={3}
          align="center"
          style={{
            background:
              GROUP_STYLE.newPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .newPatients
                .cancelledBroken
            }
            procFee={
              grandTotals
                .newPatients
                .cancelledBrokenProcFee
            }
          />
        </Summary.Cell>

      

        <Summary.Cell
          index={4}
          align="center"
          style={{
            background:
              GROUP_STYLE
                .existingPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .existingPatients
                .scheduled
            }
            procFee={
              grandTotals
                .existingPatients
                .scheduledProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={5}
          align="center"
          style={{
            background:
              GROUP_STYLE
                .existingPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .existingPatients
                .completed
            }
            procFee={
              grandTotals
                .existingPatients
                .completedProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={6}
          align="center"
          style={{
            background:
              GROUP_STYLE
                .existingPatients.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals
                .existingPatients
                .cancelledBroken
            }
            procFee={
              grandTotals
                .existingPatients
                .cancelledBrokenProcFee
            }
          />
        </Summary.Cell>

        

        <Summary.Cell
          index={7}
          align="center"
          style={{
            background:
              GROUP_STYLE.grandTotal.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals.total
                .scheduled
            }
            procFee={
              grandTotals.total
                .scheduledProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={8}
          align="center"
          style={{
            background:
              GROUP_STYLE.grandTotal.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals.total
                .completed
            }
            procFee={
              grandTotals.total
                .completedProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={9}
          align="center"
          style={{
            background:
              GROUP_STYLE.grandTotal.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals.total
                .cancelledBroken
            }
            procFee={
              grandTotals.total
                .cancelledBrokenProcFee
            }
          />
        </Summary.Cell>

        <Summary.Cell
          index={10}
          align="center"
          style={{
            background:
              GROUP_STYLE.grandTotal.bg,
          }}
        >
          <SummaryCount
            count={
              grandTotals.total
                .totalPatients
            }
            procFee={
              grandTotals.total
                .totalProcFee
            }
          />
        </Summary.Cell>

      </Summary.Row>
    </Summary>
  );



  return (
    <>
     

      <div
        className="my-2 d-flex align-items-center"
        style={{
          justifyContent:
            "space-between",
        }}
      >
        <FilterDashboard />
      </div>


      <div
        style={{
          background: "#fff",
          border:
            "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            fontSize: "15px",
            marginBottom: "10px",
            color: "#21252c",
          }}
        >
          Individual Practice Breakdown
        </div>

        <Table
          columns={clinicColumns}
          dataSource={
            enterpriseViewData
          }
          rowKey={(row) => row.id}
          pagination={false}
          size="small"
          bordered
          loading={
            isLoadingenterpriseView
          }
          summary={
            renderGrandTotalSummary
          }
        />
      </div>

    
      <div
        className="d-flex align-items-center my-2"
        style={{
          justifyContent:
            "flex-end",
          background: "#fff",
          border:
            "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "10px 16px",
        }}
      />

   

      <Modal
        show={showDetailModal}
        onHide={() =>
          setShowDetailModal(false)
        }
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title
            style={{
              fontSize: "16px",
            }}
          >
            {modalTitle}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Table
            columns={detailColumns}
            dataSource={
              adminListReportDetailsData
            }
            rowKey={(row, index) =>
              row.id ?? index
            }
            pagination={{
              pageSize: 10,
              showSizeChanger: false,
            }}
            size="small"
            bordered
            loading={
              isLoadingadminListReportDetails
            }
            locale={{
              emptyText:
                "No patient details found",
            }}
          />
        </Modal.Body>
      </Modal>

     

      <SearchPatientOverview
        searchPatientOverviewModal={
          searchPatientOverviewModal
        }
        setSearchPatientOverviewModal={
          setSearchPatientOverviewModal
        }
        isOpd={false}
        activeTab={activeTab}
        setActiveTab={
          setActiveTab
        }
      />
    </>
  );
};

export default EnterPriseViewReport;