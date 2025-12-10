import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Card, Row, Col, Button, Form, Modal } from "react-bootstrap";
import Grid from "../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInsuranceList,
  fetchInsuranceListPatientFinder,
} from "../../../redux/othersSlice/insurancePageSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { FaCalendarAlt, FaFileDownload } from "react-icons/fa";
import { Calendar } from "react-calendar";
import moment from "moment";
import { toast } from "react-toastify";
import {
  fetchPatientFinder,
  resetData,
} from "../../../redux/RevenueIQSlice/PatientFinderSlice";
import { Loader } from "../../../UI/Loader/Loader";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { DatePicker } from "antd";
import {
  fetchAddTag,
  fetchAddTagPatentFinder,
} from "../../../redux/tagSlice/AddTagSlice";
import { MdHelp } from "react-icons/md";
import PatientFinderHelpModal from "./PatientFilnderHelpModal ";
import AgeRangeSlider from "./AgeRangeSlider";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Status = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const selectGender = [
  { value: "", title: "Choose " },
  { value: "Male", title: "Male" },
  { value: "Female", title: "Female" },
  { value: "Other", title: "Other" },
  { value: "Unknown", title: "Unknown" },
];

const PatientFinder = () => {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedate, setSelectedDate] = useState(null);
  const gridRef = useRef();
  const dispatch = useDispatch();
  const {
    inputFields,
    inputFieldsValue,
    setPatientInputFields,
    clinicId,
    startDate,
    endDate,
  } = useContext(Context);
  const { PatientFinder, isLoadingPatientFinder } = useSelector(
    (state) => state.PatientFinderData
  );
  const { insuranceList } = useSelector((state) => state.insurancePageSlice);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const { addTagData } = useSelector((state) => state.addTagSlices);

  // console.log("addTagData", addTagData);
  const [data, setData] = useState({
    status: "",
    lastVisit: "",
    insurance: "",
    employer: "",
    gender: "",
    minAge: 0,
    maxAge: 100,
    tags: "",
    insurenceName: "",
  });
  // const [ageRange, setAgeRange] = useState([
  //   data?.minAge || 0,
  //   data?.maxAge || 100,
  // ]);

  useEffect(() => {
    dispatch(
      fetchAddTagPatentFinder({
        clinicId,
        Inactive: false,
      })
    );
  }, []);
  // console.log("PatientFinder", PatientFinder);
  useEffect(() => {
    // console.log("call api redux *************");
    if (inputFields !== 0 && inputFields !== "") {
      dispatch(fetchInsuranceListPatientFinder(inputFields));
      dispatch(resetData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields]);

  const handleInputChange = (field, value) => {
    if (field === "age") {
      setData((prev) => ({
        ...prev,
        minAge: value[0],
        maxAge: value[1],
      }));
    } else {
      setData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = () => {
    const finalValues = {
      inputFields,
      status: data?.status || "Active",
      insurance: data?.insurance ?? 0,
      lastVisit: data?.lastVisit
        ? moment(data?.lastVisit).format("MM-DD-YYYY")
        : "",
      gender: data?.gender || "",
      minAge: data?.minAge || 0,
      maxAge: data?.maxAge || 100,
      tags: data?.tags || "",
      insurenceName: data?.insurenceName || "",
    };

    dispatch(fetchPatientFinder(finalValues));
  };
  const showModalPlan = (params) => {
    // console.log("params", params);
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      floatingFilter: true,
      width: 220,
      minWidth: 250,
      cellRenderer: function (params) {
        // console.log("params-------->", params);
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => showModalPlan(params?.data?.id)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Date of Birth",
      field: "birthdate",
      width: 180,
      minWidth: 130,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY ")}
          </p>
        );
      },
    },
    {
      headerName: "First Visit Date",
      field: "firstVisit",
      width: 120,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value === null
              ? "..."
              : moment(params?.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },

    {
      headerName: "Last Visit Date",
      field: "lastVisit",
      width: 120,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY ")}
          </p>
        );
      },
    },
    {
      headerName: "Next Visit Date",
      field: "nextRegular",
      width: 180,
      minWidth: 130,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY ")}
          </p>
        );
      },
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };
  // console.log('allData', allData)

  useEffect(() => {
    setRowData(PatientFinder);
  }, [PatientFinder]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Patinet Finder Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Patient Finder.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  const LastVisitCalender = ({ value, onSelect, onClose }) => {
    return (
      <Modal
        size="sm"
        show={true}
        onHide={onClose}
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Body className="p-0">
          <Calendar
            onChange={(date) => {
              onSelect(date);
              onClose();
            }}
            value={value === null ? undefined : value}
          />
        </Modal.Body>
      </Modal>
    );
  };
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    handleInputChange("lastVisit", date);
  };

  return (
    <>
      <Card className="mt-3 p-3">
        <div
          style={{
            position: "absolute",
            top: "0px",
            right: "12px",
            cursor: "pointer",

            fontSize: "25px",
          }}
          onClick={() => setShowHelpModal(true)}
          title="Help"
        >
          <MdHelp />
        </div>
        <Row>
          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <strong className="mb-0 text_color">Status</strong>
            </Form.Label>
            <Form.Select
              className=""
              style={{ fontSize: "medium" }}
              onChange={(e) => handleInputChange("status", e.target.value)}
            >
              {Status?.map((x, id) => (
                <option
                  className="selectOptions"
                  style={{ color: "black" }}
                  key={id}
                  value={x.value}
                >
                  {x.title}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <strong className="mb-0 text_color">Insurance</strong>{" "}
            </Form.Label>
            <Form.Select
              style={{ fontSize: "medium" }}
              onChange={(e) => {
                let insurance = 0; // This is your 'insid'
                let insurenceName = "";

                const value = e.target.value;

                if (value === "NO_INSURANCE") {
                  insurance = 0;
                  insurenceName = "NoInsurance";
                } else if (value === "SELECT_ALL") {
                  insurance = 0;
                  insurenceName = "SelectAll";
                } else {
                  insurance = Number(value);
                  const selectedInsurance = insuranceList.find(
                    (option) => option.carrierNum.toString() === value
                  );
                  insurenceName = selectedInsurance?.carrierName || "";
                }

                handleInputChange("insurance", insurance); // this is insid
                handleInputChange("insurenceName", insurenceName); // this is name
              }}
            >
              <option
                className="selectOptions"
                style={{ color: "black" }}
                value=""
              >
                Select Insurance
              </option>
              <option value="NO_INSURANCE">No Insurance</option>
              <option value="SELECT_ALL">Select All</option>
              {insuranceList?.map((option, id) => (
                <option key={id} value={option.carrierNum}>
                  {option.carrierName}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <strong className="mb-0  text_color">Last Visit</strong>
            </Form.Label>
            <br />
            <Button
              className="btn btn-light d-flex align-items-center"
              onClick={() => setIsModalOpen(true)}
              style={{ width: "137px" }}
            >
              {selectedate
                ? moment(selectedate).format("MM-DD-YYYY")
                : "Select Date"}
              <FaCalendarAlt style={{ marginLeft: "12px" }} />
            </Button>
            {/* 👇 Render the modal */}
            {isModalOpen && (
              <LastVisitCalender
                value={selectedate}
                onSelect={(date) => handleDateSelect(date)}
                onClose={() => setIsModalOpen(false)}
              />
            )}
          </Col>
        </Row>
        <strong className="my-3 text_color">Demographics</strong>
        <Row>
          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <h6 className="mb-0">Gender</h6>
            </Form.Label>
            <Form.Select
              className=""
              style={{ fontSize: "medium" }}
              onChange={(e) => handleInputChange("gender", e.target.value)}
            >
              {selectGender?.map((option, id) => (
                <option key={id} value={option.value}>
                  {option.title}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col lg={4} md={4} sm={6} style={{ marginTop: "12px" }}>
            <Form.Label className="px-1 w-100 d-flex justify-content-between">
              <h6 className="mb-0 ">Age </h6>
              <h6 className="mb-0 ">{data.age}</h6>
            </Form.Label>
            {/* <Form.Range
              className="form-range"
              style={{ fontSize: "medium" }}
              value={data.age}
              onChange={(e) => handleInputChange("age", e.target.value)}
            /> */}

            <AgeRangeSlider
              value={[data.minAge, data.maxAge]}
              onChange={(val) => handleInputChange("age", val)}
            />
          </Col>
          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <strong className="mb-0 text_color">Tags</strong>{" "}
            </Form.Label>
            <Form.Select
              className=""
              style={{ fontSize: "medium" }}
              onChange={(e) => handleInputChange("tags", e.target.value)}
            >
              <option
                className="selectOptions"
                style={{ color: "black" }}
                value=""
              >
                Select Tag
              </option>
              {addTagData?.map((option, id) => (
                <option key={id} value={option.tagName}>
                  {option.tagName}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
        <div className="mt-2">
          <div className="d-flex justify-content-end mr-3  gap-3">
            <div className="d-flex justify-content-end ">
              <Button onClick={() => handleSubmit()} className="mt-2 exportBtn">
                Search
              </Button>
            </div>
            <div>
              {rowData && rowData.length > 0 && (
                <Button
                  onClick={onBtnExport}
                  className="d-flex exportBtn align-items-center mt-2 exportBtnnn"
                >
                  Export
                  <FaFileDownload className="mx-1" />
                </Button>
              )}
            </div>
          </div>
          {isLoadingPatientFinder && <Loader paramsHeight={50} />}
          {rowData.length === 0 ? null : (
            <Grid
              // onGridReady={onGridReady}
              columnDefs={columnDefs}
              rowData={Array.isArray(rowData) ? rowData : []}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={isLoadingPatientFinder}
              setRowData={setRowData}
            />
          )}
        </div>
      </Card>
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
      <PatientFinderHelpModal
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </>
  );
};

export default PatientFinder;
