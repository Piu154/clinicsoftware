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
import { fetchInsuranceList } from "../../../redux/othersSlice/insurancePageSlice";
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

const Status = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const selectGender = [
  { value: "", title: "Choose " },
  { value: "Male", title: "Male" },
  { value: "Female", title: "Female" },
  { value: "Others", title: "Others" },
];

const PatientFinder = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const { inputFields, inputFieldsValue, setPatientInputFields } =
    useContext(Context);
  const { PatientFinder, isLoadingPatientFinder } = useSelector(
    (state) => state.PatientFinderData
  );
  const { insuranceList } = useSelector((state) => state.insurancePageSlice);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const [data, setData] = useState({
    status: "",
    lastVisit: new Date(),
    insurance: "",
    employer: "",
    gender: "",
    age: 0,
  });
  // console.log("PatientFinder", PatientFinder);
  useEffect(() => {
    // console.log("call api redux *************");
    if (inputFields !== 0 && inputFields !== "") {
      dispatch(fetchInsuranceList(inputFields));
      dispatch(resetData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields]);

  const handleInputChange = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const finalValues = {
      inputFields: inputFields,
      status: data.status,
      insurance: data.insurance,
      lastVisit: moment(data.lastVisit).format("MM-DD-YYYY"),
      gender: data.gender,
      age: data.age,
    };

    dispatch(fetchPatientFinder(finalValues));
    // try {
    //    const response = await axiosInstance.get(`/api/Revenue/patient-finder?clinicid=${inputFields}&status=${data.status}&insId=${data.insurance}&lastvisit=${moment(data.lastVisit).format("MM-DD-YYYY")}&Gender=${data.gender}&Age=${data.age}`);
    //    console.log('response', response)
    //    if (response?.status === 200) {

    //    } else {
    //    }
    // } catch (error) {
    //    console.error('error', error);
    //    toast.error("An Error Occurred", { position: "top-right" });
    // }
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
    // {
    //   headerName: "Last Contact",
    //   field: "lastContact",
    //   width: 120,
    //   minWidth: 120,
    //   cellRenderer: function (params) {
    //     return (
    //       <p className="  ">
    //         {/* {params.value} */}
    //         {params.value === null
    //           ? "...."
    //           : moment(params.value).format("MM-DD-YYYY")}
    //       </p>
    //     );
    //   },
    // },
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
              : moment(params.value).format("MM-DD-YYYY h:mm A")}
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
    const params = {
      fileName: `${inputFieldsValue} Patient Finder.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const LastVisitCalender = useCallback(() => {
    return (
      <div>
        <Modal
          size="sm"
          show={isModalOpen}
          onHide={() => setIsModalOpen(false)}
          className=""
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Body className="p-0">
            <Calendar
              onChange={(e) => {
                handleInputChange("lastVisit", e);
                setIsModalOpen(false);
              }}
              value={data.lastVisit}
            />
          </Modal.Body>
        </Modal>
      </div>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalOpen]);

  return (
    <>
      <Card className="mt-3 p-3">
        <Row>
          <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <strong className="mb-0 text_color">Status</strong>
            </Form.Label>
            <Form.Select
              className=""
              style={{ fontSize: "medium" }}
              //  defaultValue={FollowUpCampData?.isActive}
              onChange={(e) => handleInputChange("status", e.target.value)}
            >
              <option
                className="selectOptions"
                style={{ color: "black" }}
                value=""
              >
                Select Status
              </option>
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
              className=""
              style={{ fontSize: "medium" }}
              onChange={(e) => handleInputChange("insurance", e.target.value)}
            >
              <option
                className="selectOptions"
                style={{ color: "black" }}
                value=""
              >
                Select Insurance
              </option>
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
            <br />{" "}
            <Button
              className="btn btn-light d-flex align-items-center"
              onClick={() => setIsModalOpen(true)}
            >
              {moment(data.lastVisit).format("MM-DD-YYYY")}{" "}
              <FaCalendarAlt className="ml-4" />
            </Button>
            <LastVisitCalender />
          </Col>
        </Row>
        <strong className="my-3 text_color">Demographics</strong>
        <Row>
          {/* <Col lg={4} md={4} sm={6}>
            <Form.Label>
              <h6 className="mb-0">Employer</h6>
            </Form.Label>
            <Form.Select
              disabled
              className=""
              style={{ fontSize: "medium" }}
              onChange={(e) => handleInputChange("employer", e.target.value)}
            >
              <option
                className="selectOptions"
                style={{ color: "black" }}
                value=""
              >
                Select Employer
              </option>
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
          </Col> */}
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
          <Col lg={4} md={4} sm={6}>
            <Form.Label className="px-1 w-100 d-flex justify-content-between">
              <h6 className="mb-0 ">Age </h6>
              <h6 className="mb-0 ">{data.age}</h6>
            </Form.Label>
            <Form.Range
              className="form-range"
              style={{ fontSize: "medium" }}
              value={data.age}
              onChange={(e) => handleInputChange("age", e.target.value)}
            />
          </Col>
        </Row>
        <div className="mt-2">
          {isLoadingPatientFinder && <Loader paramsHeight={50} />}
          <div className="d-flex justify-content-end mr-3 mt-2">
            {rowData && rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center mt-2"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
          {rowData.length === 0 ? null : (
            <Grid
              // onGridReady={onGridReady}
              columnDefs={columnDefs}
              rowData={rowData}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={isLoadingPatientFinder}
              setRowData={setRowData}
            />
          )}
        </div>
        <div className="d-flex justify-content-end mt-3">
          <Button onClick={() => handleSubmit()}>Search</Button>
        </div>
      </Card>
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
      />
    </>
  );
};

export default PatientFinder;
