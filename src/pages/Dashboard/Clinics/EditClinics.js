import React, { useEffect, useRef, useState } from "react";
import { Formik } from "formik";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { TextInput } from "../../../components/common/inputField";
import { validationSchema } from "../../../components/models/EditClinicsModel.js";
import { fetchEditClinic } from "../../../redux/clinicsSlice/AddOrEditClinicSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  fetchClinics,
  fetchClinicsByOrg,
} from "../../../redux/clinicsSlice/ClinicsSlice";
import { Tabs } from "antd";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import ConfirmationModal from "./Sync/ConfirmationModal.js";
import ClinicFormsClinics from "./ClinicForms/ClinicFormsClinics.js";
import Documents from "./Documents/Documents.js";
import { fetchchangeEmployeeRole } from "../../../redux/getEmployeeSlice/getEmployeeSlice.js";
import AddDocuments from "./Documents/AddDocuments.js";
import AddTags from "./Documents/AddTags.js";
import Tags from "./Documents/Tags.js";

const selectOptions = [
  { id: true, text: "Active" },
  { id: false, text: "Inactive" },
];
const EditClinics = ({ modifyId, showEdit, setShowEdit, orgId }) => {
  const dispatch = useDispatch();
  const [confirmModal, setConfirmModal] = useState(false);
  const [sync, setSync] = useState("");
  const [id, setId] = useState(null);
  const { organizations } = useSelector((state) => state.organizations);
  // const{clinics}useSelector(())
  const { isLoadingEditClinic } = useSelector((state) => state.AddOrEditClinic);
  const { allClinics, clinics } = useSelector((state) => state.clinicsSlices);
  const [treatmentCo, setTreatmentCo] = useState("");
  const [tagOpen, setNewTagtOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Tab 1");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const tabsContainerRef = useRef(null);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [showSyncProvider, setShowSyncProvider] = useState();
  const getSyncProvder = () => {
    const matchSendFormUrl = authData.includes(
      "/dashboard/clinics/Sync Providers"
    );

    setShowSyncProvider(matchSendFormUrl);
  };

  useEffect(() => {
    getSyncProvder();
  }, []);
  const tabKeys = [
    "Tab1", // Overview
    "Tab2", // Account
    "Tab3", // Treatment
    "Tab4", // Details
    "Tab5", // Collection
    "Tab6", // Communications
    "Tab7", // Doc History
    "Tab8", // Sent SMS
  ];
  // console.log("modifyId", modifyId);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    if (!isMobile) return;
    const navWrap =
      tabsContainerRef.current?.querySelector(".ant-tabs-nav-wrap");
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active"
    );
    if (navWrap && activeTabEl) {
      const navRect = navWrap.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      if (tabRect.left < navRect.left || tabRect.right > navRect.right) {
        const offset = tabRect.left - navRect.left - 16;
        navWrap.scrollBy({ left: offset, behavior: "smooth" });
      }
    }
  }, [activeTab]);
  const currentTabIndex = tabKeys.indexOf(activeTab);
  const scrollActiveTabIntoView = () => {
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active"
    );
    if (activeTabEl) {
      activeTabEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  useEffect(() => {
    if (isMobile) {
      setTimeout(scrollActiveTabIntoView, 100);
    }
  }, [activeTab]);
  const EditClinicSubmit = async (values, { resetForm }) => {
    // console.log("values", values);
    const finalValues = {
      id: values.id,
      ClinicName: values.clinicName,
      OrganizationId: Number(values.organizationId),
      Active: JSON.parse(values.active),
      RedirectionUrlOnAppointment: values.redirectionUrlOnAppointment,
      City: values.city,
      Address: values.address,
      PhoneNumber: values.phoneNumber,
      Zip: values.zip,
      State: values.state,
      sikkaPracticeID: values.sikkaPracticeID,
      goHighLevelAPIToken:
        values.goHighLevelAPIToken === null ? "" : values.goHighLevelAPIToken,
      NewPatientTag: values.newPatientTag,
      NPI: values.npi,
      dataSync:
        values.dataSync === "true"
          ? true
          : values.dataSync === "false"
          ? false
          : values.dataSync, // Ensure boolean conversion
      dataSyncPostOpdUpgrade:
        values.dataSyncPostOpdUpgrade === "true"
          ? true
          : values.dataSyncPostOpdUpgrade === "false"
          ? false
          : values.dataSyncPostOpdUpgrade,
      TaxId: values.taxId,
      OPDApikey: values.opdApikey,
      latitude: Number(values.latitude),
      longitude: Number(values.longitude),
      OfficeUserEmail: values.officeUserEmail,
      NexHealthlocationId: Number(values.nexHealthlocationId),
      CreatedOn: values.createdOn,
      CreatedBy: values.createdBy,
      treatmentCoordinatorId:
        Array.isArray(values.treatmentCoOrdinator) &&
        values.treatmentCoOrdinator.length > 0
          ? values.treatmentCoOrdinator[0].id
          : "",
      // ModifiedBy: nameBy,
      // casdsad: treatmentCo,
    };
    // console.log("finalValues", finalValues);
    await dispatch(fetchEditClinic(finalValues))
      .unwrap()
      .then((res) => {
        // console.log('res', res)
        if (res.data === "Edit Clinic Succesfully") {
          resetForm();
          dispatch(fetchClinics(true));

          toast.success("Clinic updated successfully", {
            position: "top-right",
          });
          setShowEdit(false);
          dispatch(fetchClinicsByOrg(orgId));
        } else {
          toast.error("Failed to Update Clinic", {
            position: "top-right",
          });
        }
      })
      .catch(() => {
        toast.error("An Error Occured", {
          position: "top-right",
        });
      });
  };

  const handelSyncConfirmation = (params) => {
    setSync(params);
    setId(modifyId.id);
    setConfirmModal(true);
  };

  // console.log('modifyId.treatmentCoOrdinator:', modifyId?.treatmentCoOrdinator);
  <Col lg={6} className="mt-3">
    <Form.Group>
      <Form.Label className="newww">Treatment Co-ordinator</Form.Label>

      <Form.Select
        value={treatmentCo}
        onChange={(e) => {
          const newTccId = e.target.value;
          handleTccChange(newTccId);
        }}
      >
        <option value={""}>No Co-ordinator available</option>
        {modifyId?.treatmentCoOrdinator?.length > 0 &&
          modifyId.treatmentCoOrdinator?.map((coordinator) => (
            <option key={coordinator.id} value={coordinator.id}>
              {coordinator.employeeName}
            </option>
          ))}
      </Form.Select>
    </Form.Group>
  </Col>;

  const handleTccChange = (newTccId) => {
    // console.log('newTccId', newTccId);
    setTreatmentCo(newTccId);
    if (newTccId == "") {
      // toast.success('Treatment Co-ordinator available selected', {
      //   position: 'top-right',
      // });

      const currentDefault = modifyId?.treatmentCoOrdinator?.find(
        (el) => el.default === true
      );

      if (currentDefault) {
        const values = {
          Id: currentDefault.id,
          EmployeeName: currentDefault.employeeName,
          RoleId: currentDefault.roleId,
          ClinicId: currentDefault.clinicId,
          default: false,
          active: currentDefault.active,
        };

        // console.log('values111 :>> ', values);
        dispatch(fetchchangeEmployeeRole(values))
          .unwrap()
          .then(() => {
            toast.success("Treatment Co-ordinator changed successfully", {
              position: "top-right",
            });
            dispatch(fetchClinicsByOrg(orgId));
            // setShowEdit(false);
            setTreatmentCo(newTccId);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } else {
      const datax = modifyId?.treatmentCoOrdinator?.find(
        (el) => el.id == newTccId
      );
      // console.log('datax :>> ', datax);

      if (datax) {
        const values = {
          Id: datax.id,
          EmployeeName: datax.employeeName,
          RoleId: datax.roleId,
          ClinicId: datax.clinicId,
          default: true,
          active: datax.active,
        };

        dispatch(fetchchangeEmployeeRole(values))
          .unwrap()
          .then(() => {
            toast.success("Treatment Co-ordinator changed successfully!", {
              position: "top-right",
            });
            dispatch(fetchClinicsByOrg(orgId));
            setTreatmentCo(newTccId);
            // setShowEdit(false);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    }
  };
  useEffect(() => {
    const datax = modifyId?.treatmentCoOrdinator?.find(
      (el) => el.default === true
    );

    if (datax) {
      setTreatmentCo(datax.id);
    } else {
      setTreatmentCo("");
    }
  }, [modifyId]);
  const goToPrevTab = () => {
    if (currentTabIndex > 0) {
      const newIndex = currentTabIndex - 1;
      setActiveTab(tabKeys[newIndex]);
      setTimeout(scrollActiveTabIntoView, 100);
    }
  };

  const goToNextTab = () => {
    if (currentTabIndex < tabKeys.length - 1) {
      const newIndex = currentTabIndex + 1;
      setActiveTab(tabKeys[newIndex]);
      setTimeout(scrollActiveTabIntoView, 100);
    }
  };

  // console.log("selectOptions", selectOptions);
  return (
    <>
      <Modal
        size="xl"
        show={showEdit}
        onHide={() => setShowEdit(false)}
        className="pr"
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Clinic : {modifyId?.clinicName}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="">
          <Formik
            initialValues={modifyId}
            validationSchema={validationSchema}
            onSubmit={EditClinicSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <Form onSubmit={handleSubmit} className="px-3">
                <Row>
                  {/* BASIC DETAILS */}
                  <div className="tab-scroll-container" ref={tabsContainerRef}>
                    <Tabs
                      activeKey={activeTab}
                      onChange={setActiveTab}
                      tabBarExtraContent={
                        isMobile
                          ? {
                              left: (
                                <button
                                  type="button"
                                  onClick={goToPrevTab}
                                  className="tab-nav-arroww"
                                ></button>
                              ),
                              right: (
                                <button
                                  type="button"
                                  onClick={goToNextTab}
                                  className="tab-nav-arroww"
                                ></button>
                              ),
                            }
                          : null
                      }
                    >
                      <Tabs.TabPane
                        tab="Basic Details"
                        key="Tab 1"
                        className="pb-3"
                      >
                        <Row className="my-2">
                          <Col lg={6}>
                            <TextInput
                              name="clinicName"
                              type="text"
                              placeholder="Clinic name"
                              display="Clinic Name"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.clinicName}
                              error={errors.clinicName}
                              touched={touched.clinicName}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <div className="mt-1 mb-3">
                              <Form.Label>
                                Organization Name{" "}
                                <span className="text-danger">*</span>{" "}
                              </Form.Label>
                              <Form.Select
                                aria-label="Default select example"
                                name="organizationId"
                                type="text"
                                placeholder="Organization Name"
                                display="Organization Name"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.organizationId}
                                error={errors.organizationId}
                                touched={touched.organizationId}
                                isInvalid={
                                  touched.organizationId &&
                                  !!errors.organizationId
                                }
                                isValid={
                                  touched.organizationId &&
                                  !errors.organizationId
                                }
                              >
                                <option value="">
                                  Select Organization Name
                                </option>
                                {organizations?.map((items, index) => (
                                  <option
                                    className="selectOptions"
                                    key={index}
                                    value={items.id}
                                  >
                                    {items.organizationName}
                                  </option>
                                ))}
                              </Form.Select>
                              {touched.organizationId &&
                                errors.organizationId && (
                                  <small className="text-danger error_field">
                                    {errors.organizationId}
                                  </small>
                                )}
                            </div>
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="phoneNumber"
                              type="text"
                              placeholder="Phone number"
                              display="Phone Number"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.phoneNumber}
                              error={errors.phoneNumber}
                              touched={touched.phoneNumber}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="city"
                              type="text"
                              placeholder="City"
                              display="City"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.city}
                              error={errors.city}
                              touched={touched.city}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="address"
                              type="text"
                              placeholder="Address"
                              display="Address"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.address}
                              error={errors.address}
                              touched={touched.address}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="zip"
                              type="text"
                              placeholder="ZIP code"
                              display="ZIP code"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.zip}
                              error={errors.zip}
                              touched={touched.zip}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="state"
                              type="text"
                              placeholder="State"
                              display="State"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.state}
                              error={errors.state}
                              touched={touched.state}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="longitude"
                              type="text"
                              placeholder="Longitude"
                              display="Longitude"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.longitude}
                              error={errors.longitude}
                              touched={touched.longitude}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="latitude"
                              type="text"
                              placeholder="Latitude"
                              display="Latitude"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.latitude}
                              error={errors.latitude}
                              touched={touched.latitude}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="officeUserEmail"
                              type="text"
                              placeholder="Office User Email"
                              display="Office User Email"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.officeUserEmail}
                              error={errors.officeUserEmail}
                              touched={touched.officeUserEmail}
                            />
                          </Col>
                          <Col lg={6}>
                            <Form.Group>
                              <Form.Label className="mt-2">
                                Redirection URL
                              </Form.Label>

                              <Form.Control
                                name="redirectionUrlOnAppointment"
                                type="text"
                                // pattern="((ftp|http|https):\/\/)?"
                                placeholder="example.com"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.redirectionUrlOnAppointment}
                                error={errors.redirectionUrlOnAppointment}
                                touched={touched.redirectionUrlOnAppointment}
                                isInvalid={
                                  touched.redirectionUrlOnAppointment &&
                                  !!errors.redirectionUrlOnAppointment
                                }
                                isValid={
                                  touched.redirectionUrlOnAppointment &&
                                  !errors.redirectionUrlOnAppointment
                                }
                              />
                              {touched.redirectionUrlOnAppointment &&
                                errors.redirectionUrlOnAppointment && (
                                  <small className="text-danger error_field">
                                    {errors.redirectionUrlOnAppointment}
                                  </small>
                                )}
                            </Form.Group>
                            {/* <TextInput
                      name="redirectionUrlOnAppointment"
                      type="url"
                      placeholder="Redirection URL"
                      display="Redirection URL"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.redirectionUrlOnAppointment}
                      error={errors.redirectionUrlOnAppointment}
                      touched={touched.redirectionUrlOnAppointment}
                      required
                    /> */}
                          </Col>
                          <Col lg={6}>
                            <Form.Label>
                              Active <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Select
                              aria-label="Default select example"
                              name="active"
                              type="number"
                              placeholder="Active"
                              display="Active"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.active}
                              error={errors.active}
                              isInvalid={touched.active && !!errors.active}
                              isValid={touched.active && !errors.active}
                            >
                              {selectOptions?.map((items, index) => (
                                <option
                                  className="selectOptions"
                                  key={index}
                                  value={items.id}
                                >
                                  {items.text}
                                </option>
                              ))}
                            </Form.Select>
                          </Col>

                          <Col lg={6} className="mt-3">
                            <Form.Label>Data Sync Active </Form.Label>
                            <Form.Select
                              aria-label="Default select example"
                              name="dataSync"
                              type="number"
                              onChange={(e) => {
                                const value = e.target.value === "true";
                                handleChange(e); // Formik handler
                                if (value) {
                                  handleChange({
                                    target: {
                                      name: "dataSyncPostOpdUpgrade",
                                      value: false,
                                    },
                                  }); // Set other field to Inactive
                                }
                              }}
                              onBlur={handleBlur}
                              value={String(values.dataSync)}
                              error={errors.active}
                              isInvalid={touched.dataSync && !!errors.dataSync}
                              isValid={touched.dataSync && !errors.dataSync}
                              // disabled={values.dataSyncPostOpdUpgrade}
                            >
                              {selectOptions.map((item, index) => (
                                <option
                                  key={index}
                                  value={item.id}
                                  // disabled={
                                  //   item.id === true &&
                                  //   values.dataSyncPostOpdUpgrade
                                  // }
                                >
                                  {item.text}
                                </option>
                              ))}
                            </Form.Select>
                          </Col>
                          <Col lg={6} className="mt-3">
                            <Form.Label>Data Sync Post OPD Upgrade </Form.Label>
                            <Form.Select
                              aria-label="Default select example"
                              name="dataSyncPostOpdUpgrade"
                              type="number"
                              onChange={(e) => {
                                const value = e.target.value === "true"; // Convert string to boolean
                                handleChange(e); // Formik handler
                                if (value) {
                                  handleChange({
                                    target: { name: "dataSync", value: false },
                                  }); // Set other field to Inactive
                                }
                              }}
                              onBlur={handleBlur}
                              value={String(values.dataSyncPostOpdUpgrade)}
                              error={errors.active}
                              isInvalid={
                                touched.dataSyncPostOpdUpgrade &&
                                !!errors.dataSyncPostOpdUpgrade
                              }
                              isValid={
                                touched.dataSyncPostOpdUpgrade &&
                                !errors.dataSyncPostOpdUpgrade
                              }
                            >
                              {selectOptions.map((item, index) => (
                                <option key={index} value={item.id}>
                                  {item.text}
                                </option>
                              ))}
                            </Form.Select>
                          </Col>
                          <Col lg={6} className="mt-3">
                            <Form.Group>
                              <Form.Label className="newww">
                                {" "}
                                Treatment Co-ordinator
                              </Form.Label>
                              {/* <Form.Control
                              type='text'
                              value={
                                modifyId?.treatmentCoOrdinator &&
                                modifyId.treatmentCoOrdinator.length > 0
                                  ? modifyId.treatmentCoOrdinator
                                      ?.map(
                                        (coordinator) =>
                                          coordinator.employeeName
                                      )
                                      .join(', ')
                                  : 'No Co-ordinator available'
                              }
                              readOnly
                            /> */}

                              <Form.Select
                                value={treatmentCo}
                                onChange={(e) => {
                                  const newTccId = e.target.value;
                                  handleTccChange(newTccId);
                                }}
                              >
                                <option value={""}>
                                  No Co-ordinator available
                                </option>
                                {modifyId?.treatmentCoOrdinator &&
                                modifyId.treatmentCoOrdinator.length > 0
                                  ? modifyId.treatmentCoOrdinator?.map(
                                      (coordinator) => (
                                        <option
                                          key={coordinator.id}
                                          value={coordinator.id}
                                        >
                                          {coordinator.employeeName}
                                        </option>
                                      )
                                    )
                                  : null}
                              </Form.Select>
                            </Form.Group>
                          </Col>
                        </Row>
                      </Tabs.TabPane>

                      {/* API DETAILS */}
                      <Tabs.TabPane tab="API Details" key="Tab 2">
                        <Row className="apiDetails d-flex justify-content-between flex-wrap py-2">
                          <Col lg={6}>
                            <TextInput
                              name="nexHealthlocationId"
                              type="text"
                              placeholder="NexHealth location Id"
                              display="NexHealth location Id"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.nexHealthlocationId}
                              error={errors.nexHealthlocationId}
                              touched={touched.nexHealthlocationId}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="opdApikey"
                              type="text"
                              placeholder="Open Dental Api key "
                              display="Open Dental Api key "
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.opdApikey}
                              error={errors.opdApikey}
                              touched={touched.opdApikey}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="goHighLevelAPIToken"
                              type="text"
                              placeholder="Go High Level API Token"
                              display="Go High Level API Token"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.goHighLevelAPIToken}
                              error={errors.goHighLevelAPIToken}
                              touched={touched.goHighLevelAPIToken}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="newPatientTag"
                              type="text"
                              placeholder="Tag to be used for Go High Level API Token"
                              display="New Patient Tag"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.newPatientTag}
                              error={errors.newPatientTag}
                              touched={touched.newPatientTag}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="npi"
                              type="text"
                              placeholder="Provider NPI"
                              display="Provider NPI"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.npi}
                              error={errors.npi}
                              touched={touched.npi}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="taxId"
                              type="text"
                              placeholder="Provider TAXID"
                              display="Provider TAXID"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.taxId}
                              error={errors.taxId}
                              touched={touched.taxId}
                            />
                          </Col>
                        </Row>
                        <Row>
                          <Col lg={4} md={4}>
                            {showSyncProvider && (
                              <Button
                                className="ne_btn ne_btn_primary d-flex justify-content-center align-items-center mb-2"
                                style={{
                                  textTransform: "capitalize",
                                  width: "80%",
                                }}
                                onClick={() =>
                                  handelSyncConfirmation("Provider/Operatory")
                                }
                              >
                                Sync Provider/Operatory
                              </Button>
                            )}
                          </Col>
                          <Col
                            lg={4}
                            md={4}
                            className="d-flex justify-content-end"
                          >
                            <Button
                              className="ne_btn ne_btn_primary d-flex justify-content-center align-items-center mb-2"
                              style={{
                                textTransform: "capitalize",
                                width: "80%",
                              }}
                              onClick={() => handelSyncConfirmation("Schedule")}
                            >
                              Sync Schedule
                            </Button>
                          </Col>
                          <Col
                            lg={4}
                            md={4}
                            className="d-flex justify-content-end"
                          >
                            <Button
                              className="ne_btn ne_btn_primary d-flex justify-content-center align-items-center mb-2"
                              style={{
                                textTransform: "capitalize",
                                width: "80%",
                              }}
                              onClick={() =>
                                handelSyncConfirmation("DocCategory")
                              }
                            >
                              Sync Doc Category
                            </Button>
                          </Col>
                        </Row>
                      </Tabs.TabPane>

                      {/* FORMS */}
                      <Tabs.TabPane tab="Forms" key="Tab 3" className="pb-4">
                        <ClinicFormsClinics
                          showEdit={showEdit}
                          clinicId={modifyId}
                        />
                      </Tabs.TabPane>
                      {/* FORMS */}
                      {/* FORMS */}
                      <Tabs.TabPane
                        tab="Documents"
                        key="Tab 4"
                        className="pb-2"
                      >
                        <Documents
                          clinic={{
                            clinicId: modifyId.id,
                            clinicName: modifyId.clinicName,
                          }}
                        />
                      </Tabs.TabPane>
                      <Tabs.TabPane
                        tab="Tag Details"
                        key="Tab 5"
                        className="pb-2"
                      >
                        <Tags
                          clinicId={modifyId?.id}
                          // newTagOpen={tagOpen}
                          // setNewTagOpen={setNewTagtOpen}
                        />
                      </Tabs.TabPane>
                      {/* FORMS */}
                    </Tabs>
                  </div>
                </Row>
                {activeTab !== "Tab 5" && (
                  <Row className="justify-content-center my-4">
                    <Col lg={6}>
                      <Button
                        onClick={(e) => {
                          if (isLoadingEditClinic) {
                            e.preventDefault();
                          }
                        }}
                        type="submit"
                        className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                      >
                        {isLoadingEditClinic ? (
                          <>
                            Updating
                            <RunningLoader
                              fontSize={"1rem"}
                              width={"1.35rem"}
                            />
                          </>
                        ) : (
                          <>Submit</>
                        )}
                      </Button>
                    </Col>
                  </Row>
                )}
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>

      <ConfirmationModal
        confirmModal={confirmModal}
        setConfirmModal={setConfirmModal}
        sync={sync}
        id={id}
      />
    </>
  );
};

export default EditClinics;
