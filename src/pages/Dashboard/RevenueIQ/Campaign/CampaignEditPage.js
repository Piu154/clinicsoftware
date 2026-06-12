import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { DatePicker, Select, Switch } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAddEditCampaign,
  fetchFollowUpCampData,
  fetchFollowUpServices,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import moment from "moment";
import PatientPlans from "./CampPatient";

const CampStatusList = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const AndOr = [
  { value: null, title: "Select" },
  { value: "And", title: "And" },
  { value: "Or", title: "Or" },
];

const AppmtType = [
  { value: null, title: "Select" },
  { value: "Open", title: "Open" },
  { value: "Complete", title: "Complete" },
  { value: "Scheduled", title: "Scheduled" },
  { value: "Broken", title: "Broken" },
];

const SchedulesCloser = [
  { value: 1, title: "Any appointment scheduled" },
  { value: 2, title: "Treatment specific appointment scheduled" },
];

const providers = [
  {
    id: 155917,
    firstName: "Hyun Sang",
    lastName: "Lim",
    active: true,
  },
  {
    id: 20280,
    firstName: "Jamie",
    lastName: "Chung DDS",
    active: true,
  },
  {
    id: 31827,
    firstName: "Lisa",
    lastName: "Liou",
    active: true,
  },
  {
    id: 224065,
    firstName: "Michael",
    lastName: "Soliman",
    active: true,
  },
  {
    id: 4878,
    firstName: "Mike",
    lastName: "Pham",
    active: true,
  },
  {
    id: 4985,
    firstName: "Tri",
    lastName: "Pham",
    active: true,
  },
  {
    id: 220918,
    firstName: "Trinh",
    lastName: "Dinh",
    active: true,
  },
  {
    id: 161781,
    firstName: "Jae Hyuk",
    lastName: "Yun",
    active: true,
  },
  {
    id: 7175,
    firstName: "Karina",
    lastName: "Davila",
    active: true,
  },
  {
    id: 155919,
    firstName: "Mi Seong",
    lastName: "Kim",
    active: true,
  },
  {
    id: 155922,
    firstName: "Yailene",
    lastName: "Perez",
    active: true,
  },
];

const CampaignEdit = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigation = useNavigate();
  const { inputFields } = useContext(Context);
  const { isLoadingFollowUpServices, FollowUpServices } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );
  // console.log('location', location.state)
  const { FollowUpCampData, isLoadingFollowUpCampData, AddEditCampaign } =
    useSelector((state) => state.FollowUpCampaignsList);
  // const [updatedName, setUpdatedName] = useState("");
  // const [campaignStatus, setCampaignStatus] = useState(null);
  const [planned, setPlanned] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [treatmentPlannedError, setTreatmentPlannedError] = useState(false); // Add state for erro
  const [closeCamp, setCloseCamp] = useState();
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [isCampPatientOpen, setIsCampPatientOpen] = useState(false);
  const [isLoadingSave, setIsLoadingSave] = useState(false);
  const [isLoadingSaveAndView, setIsLoadingSaveAndView] = useState(false);
  const [campData, setCampData] = useState({});
  const [restrict, setRestrict] = useState(null);
  const [data, setData] = useState({
    tagUsedGHL: "",
    appmtStatus: "",
    campName: "",
    CampStatus: null,
    // tag: "",
    scheduleClosureTag: "",
    futureAppmt: null,
    scheduleClosureRules: "",
    optional: "",
    isCheckedSkip: false,
    isToday: false,
  });
  // console.log('data', data)
  useEffect(() => {
    if (FollowUpCampData?.status?.isSuccess === true) {
      setCampData(FollowUpCampData.data);
    } else {
      setCampData({});
    }
  }, [FollowUpCampData]);

  useEffect(() => {
    if (location?.state) {
      dispatch(
        fetchFollowUpServices({
          inputFields: inputFields,
          id: location?.state,
        }),
      );
      dispatch(fetchFollowUpCampData(location?.state));
    } else {
      SettingsView();
    }
  }, [inputFields, location?.state]);

  useEffect(() => {
    setData({
      campName: campData?.name,
      isCheckedSkip: campData?.isSkip,
      CampStatus: campData.isActive,
      appmtStatus: campData.appointmentStatus,
      tagUsedGHL: campData.tags,
      scheduleClosureTag: campData.scheduleClosureTags,
      futureAppmt: campData?.isNextApt,
      optional: campData?.optional,
      isToday: campData?.isToday,
    });
    setRestrict(campData.appointmentStatus !== null);
    setCloseCamp(campData?.closeCamp);
    if (!selectedStartDate && !selectedEndDate) {
      setSelectedStartDate(campData?.startDate);
      setSelectedEndDate(campData?.endDate);
    }
  }, [campData]);

  useEffect(() => {
    setPlanned(
      Array.isArray(FollowUpServices)
        ? FollowUpServices.filter(
            (option) => option.plannedIsActive === "true",
          )?.map((option) => option.procCode)
        : [],
    );

    setCompleted(
      Array.isArray(FollowUpServices)
        ? FollowUpServices.filter(
            (option) => option.completeIsActive === "true",
          )?.map((option) => option.procCode)
        : [],
    );
  }, [FollowUpServices]);

  const handleDateChange = (date, dateString) => {
    // console.log('dateString', dateString)
    setSelectedStartDate(dateString[0]);
    setSelectedEndDate(dateString[1]);
  };
  // console.log('first', selectedStartDate, selectedEndDate)

  const handleDataChange = (name, value) => {
    if (name === "appmtStatus" && value !== null) {
      setRestrict(true);
    } else {
      setRestrict(false);
    }

    setData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSave = async () => {
    try {
      // Validate the "Treatment Planned" field
      if (planned.length === 0 && data.appmtStatus === "") {
        setTreatmentPlannedError(true);
        return;
      } else {
        setTreatmentPlannedError(false);
      }

      setIsLoadingSave(true);

      const finalValues = {
        id: campData?.id,
        name: data.campName,
        StartDate: selectedStartDate,
        EndDate: selectedEndDate,
        isToday: data.isToday,
        isActive: data.CampStatus,
        Tags: data.tagUsedGHL,
        appointmentStatus: data.appmtStatus,
        ...(restrict
          ? {}
          : {
              IsSkip: data.isCheckedSkip,
              CloseCamp: closeCamp,
              optional: data.optional,
              PlannedServices: planned,
              CompleteServices: completed,
              ScheduleClosureTags: data.scheduleClosureTag,
              IsNextApt: data.futureAppmt,
            }),
      };

      const res = await dispatch(fetchAddEditCampaign(finalValues)).unwrap();
      // console.log("res", res?.status);
      if (res?.status == 200) {
        toast.success("Campaign Edit successfully", {
          position: "top-right",
        });
        SettingsView();
      } else {
        // console.log("------------------");
        toast.error(res?.status?.errorMessage || "Failed to edit campaign.", {
          position: "top-right",
        });
      }
    } catch (error) {
      // console.log("------------------");
      toast.error(error.message || "Failed to edit campaign.", {
        position: "top-right",
      });
    } finally {
      setIsLoadingSave(false);
    }
  };

  const saveView = async () => {
    try {
      if (planned.length === 0 && data.appmtStatus === "") {
        setTreatmentPlannedError(true);
        return;
      } else {
        setTreatmentPlannedError(false);
      }

      setIsLoadingSaveAndView(true);

      const finalValues = {
        id: campData?.id,
        name: data.campName,
        StartDate: selectedStartDate,
        EndDate: selectedEndDate,
        isToday: data.isToday,
        isActive: data.CampStatus,
        Tags: data.tagUsedGHL,
        appointmentStatus: data.appmtStatus,
        ...(restrict
          ? {}
          : {
              IsSkip: data.isCheckedSkip,
              CloseCamp: closeCamp,
              optional: data.optional,
              PlannedServices: planned,
              CompleteServices: completed,
              ScheduleClosureTags: data.scheduleClosureTag,
              IsNextApt: data.futureAppmt,
            }),
      };

      const res = await dispatch(fetchAddEditCampaign(finalValues)).unwrap();

      if (res?.status == 200) {
        toast.success("Campaign Edit successfully", { position: "top-right" });
        dispatch(fetchFollowUpCampData(location?.state));
        setIsCampPatientOpen(true);
      } else {
        toast.error(
          res?.status?.errorMessage || "An Error Occurred While Patient View",
          {
            position: "top-right",
          },
        );
      }
    } catch (error) {
      toast.error(error.message || "Failed to save campaign.", {
        position: "top-right",
      });
    } finally {
      setIsLoadingSaveAndView(false);
    }
  };

  const SettingsView = () => {
    navigation("/dashboard/campaigns");
  };

  return (
    <>
      <div className="d-flex justify-content-end mt-4 mb-2">
        <Button onClick={SettingsView}>Go Back</Button>
      </div>
      <Container>
        <Row className="patient_basic_details mb-3">
          {/* First Column - Full width on mobile */}
          <Col
            xs={12}
            md={6}
            lg={4}
            className="d-flex align-items-center mb-3"
            style={{ height: "minContent" }}
          >
            <h6 className="mb-0"> Name </h6> &nbsp; &nbsp;
            {!isLoadingFollowUpCampData && (
              <div className="campName_input_wrapper">
                <Form.Control
                  name="campName"
                  type="text"
                  placeholder="Campaign Name"
                  className="fit"
                  value={data.campName}
                  onChange={(e) => handleDataChange("campName", e.target.value)}
                />
              </div>
            )}
          </Col>

          {/* Second Column - Full width on mobile */}
          <Col xs={12} md={6} lg={4} className="d-flex align-items-center mb-3">
            <h6 className="mb-0"> Campaign Date </h6> &nbsp; &nbsp;
            {!isLoadingFollowUpCampData && (
              <div className="campName_Date_wrapper">
                <DatePicker.RangePicker
                  format="MM-DD-YYYY"
                  value={[
                    selectedStartDate
                      ? moment(selectedStartDate, "MM-DD-YYYY")
                      : null,
                    selectedEndDate
                      ? moment(selectedEndDate, "MM-DD-YYYY")
                      : null,
                  ]}
                  onChange={handleDateChange}
                  allowClear={true}
                />
              </div>
            )}
          </Col>

          {/* Wrap Column 3 & 4 inside a nested Row */}
          <Col xs={12} className="d-md-flex">
            <Row className="w-100">
              {/* Third Column - half width on mobile */}
              <Col
                xs={6}
                md={6}
                lg={6}
                className="d-flex align-items-center mb-3 mb-md-0"
              >
                <input
                  type="checkbox"
                  checked={data.isToday}
                  name="isToday"
                  onChange={() => handleDataChange("isToday", !data.isToday)}
                />
                &nbsp;
                <h6 className="mb-0"> Run for Today only </h6>
              </Col>

              {/* Fourth Column - half width on mobile */}
              <Col
                xs={12}
                md={6}
                lg={6}
                className="d-flex justify-content-end align-items-center status_mobile_wrap"
              >
                <h6 className="mb-0"> Status </h6>&nbsp;&nbsp;
                {!isLoadingFollowUpCampData && (
                  <select
                    name="campStatus"
                    className={`${
                      data.CampStatus === "Active"
                        ? "status_complete"
                        : "status_broken"
                    } selectTime`}
                    style={{ fontSize: "medium" }}
                    defaultValue={data.CampStatus}
                    onChange={(e) =>
                      handleDataChange("campStatus", e.target.value)
                    }
                  >
                    {CampStatusList?.map((x, id) => (
                      <option
                        className="selectOptions"
                        style={{ color: "black" }}
                        key={id}
                        value={x.value}
                      >
                        {x.title}
                      </option>
                    ))}
                  </select>
                )}
              </Col>
            </Row>
          </Col>
        </Row>

        <div className="bg-primary rounded-top p-2">
          <h5 className="text-white bg-primary mb-0 ml-2">Audience</h5>
        </div>
        <Card className="rounded-0 p-3">
          <div className="">
            <Row>
              <Col lg={9} md={9} sm={9} className="mb-2">
                <h6>Patient is Active</h6>
                {isLoadingFollowUpServices ? (
                  <>
                    <RunningLoader fontSize={"1.25rem"} width={"1.75rem"} />
                  </>
                ) : (
                  <>
                    {planned.length === 0 ? (
                      <>
                        <h6>Any planned Services by any provider</h6>
                      </>
                    ) : (
                      <>
                        <h6>
                          {" "}
                          {planned.length > 1
                            ? "Planned Services"
                            : "Planned Service"}
                          &nbsp; [
                          {planned.length > 1
                            ? planned.slice(0, -1).join(", ") +
                              " & " +
                              planned[planned.length - 1]
                            : planned[0]}
                          ] planned by any provider
                        </h6>
                      </>
                    )}
                    {completed.length === 0 ? (
                      <>
                        <h6>Any Completed Services by any provider</h6>
                      </>
                    ) : (
                      <>
                        <h6>
                          {" "}
                          {completed.length > 1
                            ? "Completed Services"
                            : "Completed Service"}
                          &nbsp; [
                          {completed.length > 1
                            ? completed.slice(0, -1).join(", ") +
                              " & " +
                              completed[completed.length - 1]
                            : completed[0]}
                          ] planned by any provider
                        </h6>
                      </>
                    )}
                  </>
                )}
              </Col>
            </Row>{" "}
            {isLoadingFollowUpServices ? (
              <div
                className="mt-0"
                style={{ height: "30vh !important", width: "100%" }}
              >
                {" "}
                <Skeleton
                  count={13}
                  //   style={{ height: "2rem" }}
                  height={30}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
                />
              </div>
            ) : (
              <>
                <Row className="mb-3">
                  {/* /////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Tag to be Used in GHL </h6>
                    </Form.Label>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="mb-3">
                    <Form.Control
                      type="text"
                      name="tagUsedGHL"
                      placeholder="Tag to be Used in GHL"
                      className="fit "
                      style={{ width: "100%" }}
                      value={data.tagUsedGHL}
                      onChange={(e) =>
                        handleDataChange("tagUsedGHL", e.target.value)
                      }
                    />
                  </Col>
                  <Col lg={4} md={4} sm={4}></Col>
                  {/* /////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="d-flex align-items-center">
                      <h6 className="mb-0">Appointment Status </h6>&nbsp;
                      &nbsp;{" "}
                    </Form.Label>
                  </Col>
                  <Col lg={10} md={10} sm={10} className="mb-3">
                    <Select
                      className="selectTime"
                      name="appmtStatus"
                      style={{
                        fontSize: "medium",
                        fontWeight: "600",
                        width: "200px",
                      }}
                      value={data.appmtStatus}
                      onChange={(e) => handleDataChange("appmtStatus", e)}
                    >
                      {AppmtType?.map((x, id) => (
                        <Select.Option value={x.value} key={id}>
                          {x.title}
                        </Select.Option>
                      ))}
                    </Select>
                  </Col>
                  {/* /////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Treatment Planned</h6>
                    </Form.Label>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="mb-3">
                    <Select
                      mode="multiple"
                      style={{ width: "99%" }}
                      placeholder="Any Services"
                      defaultValue={FollowUpServices?.filter(
                        (option) => option.plannedIsActive === "true",
                      )?.map((option) => option.procCode)}
                      onChange={(selectedOptions) =>
                        setPlanned(selectedOptions)
                      }
                      // disabled={restrict}
                      // Add validation status and help prop for error handling
                      validatestatus={treatmentPlannedError ? "error" : ""}
                      help={
                        treatmentPlannedError &&
                        "Please select at least one service"
                      }
                    >
                      {FollowUpServices?.map((option) => (
                        <Select.Option
                          key={option.id}
                          value={option.procCode}
                          selected={option.plannedIsActive === "true"}
                        >
                          {option.procCode}
                        </Select.Option>
                      ))}
                    </Select>
                    {/* Display error message */}
                    {treatmentPlannedError && (
                      <div className="text-danger">
                        Please select at least one service
                      </div>
                    )}
                  </Col>
                  <Col lg={4} md={4} sm={4} className="mb-3">
                    <Select
                      mode="multiple"
                      style={{ width: "99%" }}
                      placeholder="Any Providers"
                      // defaultValue={['a10', 'c12']}
                      // onChange={(e) => setProvidersList(e)}
                      disabled={true}
                    >
                      {providers?.map((provider) => (
                        <Select.Option key={provider.id} value={provider.id}>
                          {provider.firstName + " " + provider.lastName}
                        </Select.Option>
                      ))}
                    </Select>
                  </Col>
                  {/* /////////////////////////////////////////////////////////// */}
                  {/* <Col lg={2} md={2} sm={2} className="d-flex align-items-center mb-3">
                    <Form.Label className="mb-0">
                      <h6>Tag</h6>
                    </Form.Label>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="mb-3">
                    <Form.Control
                      type="text"
                      name="tag"
                      placeholder="Tag"
                      className="fit "
                      style={{ width: "100%" }}
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                    />
                  </Col>
                   <Col lg={4} md={4} sm={4}></Col>  */}
                  {/* /////////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Schedule Closure Tag </h6>
                    </Form.Label>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="mb-3">
                    <Form.Control
                      name="scheduleClosureTag"
                      type="text"
                      placeholder="Schedule Closure Tag"
                      className="fit "
                      style={{ width: "100%" }}
                      value={data.scheduleClosureTag}
                      // disabled={restrict}
                      onChange={(e) =>
                        handleDataChange("scheduleClosureTag", e.target.value)
                      }
                    />
                  </Col>
                  <Col lg={4} md={4} sm={4}></Col>
                  {/* /////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Choose Any </h6>
                    </Form.Label>
                  </Col>
                  <Col lg={10} md={10} sm={10} className="mb-3">
                    <Select
                      className="selectTime"
                      name="optional"
                      style={{
                        fontSize: "medium",
                        fontWeight: "600",
                        width: "200px",
                      }}
                      value={data.optional}
                      onChange={(e) => handleDataChange("optional", e)}
                      // disabled={restrict}
                    >
                      {AndOr?.map((x, id) => (
                        <Select.Option value={x.value} key={id}>
                          {x.title}
                        </Select.Option>
                      ))}
                    </Select>
                  </Col>
                  {/* ////////////////////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Treatment Completed</h6>
                    </Form.Label>
                  </Col>
                  <Col lg={10} md={10} sm={10} className="mb-3">
                    <Select
                      mode="multiple"
                      style={{ width: "58.5%" }}
                      placeholder="Any Services"
                      defaultValue={FollowUpServices?.filter(
                        (option) => option.completeIsActive === "true",
                      )?.map((option) => option.procCode)}
                      onChange={(selectedOptions) =>
                        setCompleted(selectedOptions)
                      }
                      // disabled={restrict}
                    >
                      {FollowUpServices?.map((option) => (
                        <Select.Option
                          key={option.id}
                          value={option.procCode}
                          selected={option.completeIsActive === "true"}
                        >
                          {option.procCode}
                        </Select.Option>
                      ))}
                    </Select>
                  </Col>
                  {/* ////////////////////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center mb-3"
                  >
                    <Form.Label className="mb-0">
                      <h6>Future Appointment</h6>
                    </Form.Label>
                  </Col>
                  <Col lg={10} md={10} sm={10} className="mb-3">
                    <Switch
                      size="small"
                      name="futureAppmt"
                      checked={data.futureAppmt}
                      onChange={(e) => handleDataChange("futureAppmt", e)}
                      // disabled={restrict}
                    />
                  </Col>
                  {/* ////////////////////////////////////////////////////////////////////////// */}
                  <Col
                    lg={2}
                    md={2}
                    sm={2}
                    className="d-flex align-items-center"
                  >
                    <Form.Label className="mb-0">
                      <h6>Patient Status</h6>
                    </Form.Label>
                  </Col>
                  <Col lg={10} md={10} sm={10} className="">
                    <span className="status_complete">Active</span>
                  </Col>
                </Row>
              </>
            )}
          </div>
        </Card>

        {/* /////////////////////////////////////////////////////////////////////// */}

        <div className="bg-primary rounded-top p-2 mt-4">
          <h5 className="text-white bg-primary mb-0 ml-2">
            Owner, Closure and Expiration
          </h5>
        </div>
        <Card className="rounded-0 p-3">
          {isLoadingFollowUpServices ? (
            <>
              <div
                className="mt-0"
                style={{ height: "30vh !important", width: "100%" }}
              >
                {" "}
                <Skeleton
                  count={5}
                  style={{ height: "2rem" }}
                  //  height={30}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
                />
              </div>{" "}
            </>
          ) : (
            <>
              <Row className="">
                <Col
                  lg={2}
                  md={4}
                  sm={6}
                  className="d-flex align-items-center mb-2"
                >
                  <Form.Label className="d-flex align-items-center mb-3">
                    <h6 className="mb-0">Scheduled Closure Rules</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={8} sm={6} className="mb-3">
                  <Select
                    name="scheduleClosureRules"
                    defaultValue={
                      closeCamp === 1
                        ? "Any appointment scheduled"
                        : "Treatment specific appointment scheduled"
                    }
                    style={{ width: "50%" }}
                    onChange={(e) => setCloseCamp(e)}
                    // disabled={restrict}
                  >
                    {SchedulesCloser?.map((x, id) => (
                      <Select.Option
                        style={{ color: "black" }}
                        key={id}
                        value={x.value}
                      >
                        {x.title}
                      </Select.Option>
                    ))}
                  </Select>
                </Col>
                {/* /////////////////////////////////////////////////////// */}
                <Col lg={2} md={2} sm={2} className="mb-3"></Col>
                <Col lg={10} md={10} sm={10}>
                  <input
                    type="checkbox"
                    checked={data.isCheckedSkip}
                    name="isCheckedSkip"
                    onChange={() =>
                      handleDataChange("isCheckedSkip", !data.isCheckedSkip)
                    }
                    // disabled={restrict}
                  />
                  &nbsp; &nbsp;
                  <span className="" style={{ fontWeight: "600" }}>
                    Skip if one or more planned services are scheduled but not
                    completed
                  </span>
                </Col>
              </Row>
            </>
          )}
        </Card>
        <Row className="my-3">
          <Col
            lg={12}
            md={12}
            sm={12}
            className="d-flex justify-content-center"
          >
            <Button
              className="btn btn-primary"
              style={{ height: "max-content" }}
              onClick={() => handleSave()}
              disabled={isLoadingSave}
            >
              {isLoadingSave ? (
                <>
                  Saving
                  <RunningLoader fontSize={"1rem"} width={"1.75rem"} />
                </>
              ) : (
                "Save"
              )}
            </Button>
            <Button
              className="btn btn-primary"
              style={{ height: "max-content", marginLeft: "1rem" }}
              onClick={() => saveView()}
              disabled={isLoadingSaveAndView}
            >
              {isLoadingSaveAndView ? (
                <>
                  Saving
                  <RunningLoader fontSize={"1rem"} width={"1.75rem"} />
                </>
              ) : (
                "Save & View Patients"
              )}
            </Button>
          </Col>
        </Row>
      </Container>
      <PatientPlans
        isCampPatientOpen={isCampPatientOpen}
        setIsCampPatientOpen={setIsCampPatientOpen}
        data={{ camp: data.campName, id: location?.state }}
      />
    </>
  );
};

export default CampaignEdit;
