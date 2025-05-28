import { DatePicker } from "antd";
import moment from "moment";
import React, { useContext, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useEffect } from "react";

const selectOptions = [
  { value: "", title: "Select " },
  { value: true, title: "Yes" },
  { value: false, title: "No" },
];

const selectPlanType = [
  { value: "", title: "Select " },
  { value: "PPO", title: "PPO" },
  { value: "HMO", title: "HMO" },
  { value: "MED", title: "MED" },
];

const DentalBenefitForm = ({
  dentalBenefitFormOpen,
  setDentalBenefitFormOpen,
  selected,
  setSelected,
}) => {
  const { inputFields, inputFieldsValue, taxIDValue } = useContext(Context);
  const [sendLoading, setSendLoading] = useState(false);
  // console.log("selected", selected);

  const [formData, setFormData] = useState({
    staffName: "",
    dateVerification: null,
    doctorOfficeName: "",
    patientName: "",
    patientDOB: null,
    billingAddress: "",
    subscriberName: "",
    subscriberDob: null,
    subscriberMemID: "",
    repName: "",
    taxID: "",
    providerInOrOut: "",
    insName: "",
    insActiveDate: null,
    termDate: null,
    insMailingAddress: "",
    payorID: "",
    planType: "",
    feeSchedule: "",
    groupName: "",
    group: "",
    annualMax: "",
    annualUsed: "",
    individualFamilyDeduction: "",
    patientHasOutOfNetwork: "",
    callRefNo: "",
    ///////////////////////
    preventive: "",
    basic: "",
    major: "",
    calendarYr: "",
    orthoMax: "",
    serviceHistory: "",
  });

  useEffect(() => {
    if (selected) {
      const insMailingAddress =
        [selected.address, selected.city, selected.state, selected.zipcode]
          .filter(Boolean)
          .join(", ") || "";
      setFormData({
        patientName: selected.name || "",
        patientDOB: selected.dateOfBirth || null,
        insMailingAddress: insMailingAddress,
        doctorOfficeName: inputFieldsValue || "",
        dateVerification: moment(new Date())
          .tz("America/Menominee")
          .format("MM-DD-YYYY"),
        subscriberMemID: selected.subscriberId || "",
        subscriberName: selected.name || "",
        subscriberDob: selected.dateOfBirth || null,
        payorID: selected.carrierNum || "",
        insName: selected.carrierName || "",
        taxID: taxIDValue || "",
      });
    }
  }, [selected, inputFieldsValue, taxIDValue]);
  // console.log('formData', formData)
  const [formErrors, setFormErrors] = useState({});
  const validate = (values) => {
    const errors = {};
    if (!values.staffName) errors.staffName = "Staff Name is required";
    if (!values.repName) errors.repName = "Rep Name is required";
    if (!values.taxID) errors.taxID = "Tax ID is required";
    if (!values.billingAddress)
      errors.billingAddress = "Billing Address is required";
    if (!values.insActiveDate)
      errors.insActiveDate = "Ins Active Date is required";
    if (!values.termDate) errors.termDate = "Term Date is required";
    if (!values.groupName) errors.groupName = "Group Name is required";
    if (!values.calendarYr)
      errors.calendarYr = "Calendar Yr/Contract Yr is required";
    if (!values.orthoMax) errors.orthoMax = "Ortho Max/Age Limit is required";

    if (!values.planType) errors.planType = "Plan Type is required";
    if (!values.feeSchedule) errors.feeSchedule = "Fee Schedule is required";
    if (!values.group) errors.group = "Group No. is required";
    if (!values.annualMax) errors.annualMax = "Annual Max is required";
    if (!values.annualUsed) errors.annualUsed = "Annual Used is required";
    if (!values.individualFamilyDeduction)
      errors.individualFamilyDeduction =
        "Individual/Family Deductible  is required";
    if (!values.patientHasOutOfNetwork)
      errors.patientHasOutOfNetwork =
        "Patient Has Out Of Network benefits is required";
    if (!values.preventive) errors.preventive = "Preventive % is required";
    if (!values.basic) errors.basic = "Basic % is required";
    if (!values.major) errors.major = "Major % is required";
    if (!values.serviceHistory)
      errors.serviceHistory = "Service History is required";
    if (!values.callRefNo) errors.callRefNo = "Call Ref is required";
    return errors;
  };
  // console.log('formErrors', formErrors)
  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Optionally clear errors for this field when the user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handledateVerification = (date, dateString) => {
    setFormData((prev) => ({
      ...prev,
      dateVerification: moment(date).format("MM-DD-YYYY"),
    }));
    if (formErrors.dateVerification) {
      // Optionally clear errors for dateVerification when the user selects a date
      setFormErrors((prev) => ({ ...prev, dateVerification: undefined }));
    }
  };
  const handlepatientDOB = (date, dateString) => {
    setFormData((prev) => ({
      ...prev,
      patientDOB: moment(date).format("MM-DD-YYYY"),
    }));
    if (formErrors.patientDOB) {
      // Optionally clear errors for patientDOB when the user selects a date
      setFormErrors((prev) => ({ ...prev, patientDOB: undefined }));
    }
  };
  const handlesubscriberDob = (date, dateString) => {
    setFormData((prev) => ({
      ...prev,
      subscriberDob: moment(date).format("MM-DD-YYYY"),
    }));
    if (formErrors.subscriberDob) {
      // Optionally clear errors for subscriberDob when the user selects a date
      setFormErrors((prev) => ({ ...prev, subscriberDob: undefined }));
    }
  };

  const handleinsActiveDate = (date, dateString) => {
    setFormData((prev) => ({
      ...prev,
      insActiveDate: moment(date).format("MM-DD-YYYY"),
    }));
    if (formErrors.insActiveDate) {
      // Optionally clear errors for insActiveDate when the user selects a date
      setFormErrors((prev) => ({ ...prev, insActiveDate: undefined }));
    }
  };
  const handletermdate = (date, dateString) => {
    setFormData((prev) => ({
      ...prev,
      termDate: moment(date).format("MM-DD-YYYY"),
    }));
    if (formErrors.termDate) {
      // Optionally clear errors for termDate when the user selects a date
      setFormErrors((prev) => ({ ...prev, termDate: undefined }));
    }
  };

  const sendToOPD = async () => {
    const errors = validate(formData);
    if (Object.keys(errors).length === 0) {
      try {
        setSendLoading(true);
        const payload = {
          ClinicId: inputFields,
          PatientId: selected?.patientid,
          StaffName: formData?.staffName,
          RepName: formData?.repName,
          DateVerification: moment(new Date(formData.dateVerification)).format(
            "YYYY-MM-DD"
          ),
          TaxID: formData?.taxID,
          DoctorOfficeName: formData?.doctorOfficeName,
          ProviderInOrOut: formData?.providerInOrOut,
          BillingAddress: formData?.billingAddress,
          InsName: formData?.insName,
          PatientName: formData.patientName,
          InsActiveDate: moment(new Date(formData.insActiveDate)).format(
            "YYYY-MM-DD"
          ),
          termDate: moment(new Date(formData.termDate)).format("YYYY-MM-DD"),
          PatientDOB: moment(new Date(formData.patientDOB)).format(
            "YYYY-MM-DD"
          ),
          InsMailingAddress: formData.insMailingAddress,
          SubscriberName: formData.subscriberName,
          PayorID: String(formData.payorID),
          SubscriberDob: moment(new Date(formData.subscriberDob)).format(
            "YYYY-MM-DD"
          ),
          PlanType: formData.planType,
          SubscriberMemID: formData.subscriberMemID,
          FeeSchedule: formData.feeSchedule,
          GroupName: formData.feeSchedule,
          Group: formData.group,
          Preventive: formData.preventive,
          Basic: formData.basic,
          Major: formData.major,
          AnnualMax: formData.annualMax,
          AnnualUsed: formData.annualUsed,
          CalendarYr: formData.calendarYr,
          IndividualFamilyDeduction: formData.individualFamilyDeduction,
          OrthoMax: formData.orthoMax,
          PatientHasOutOfNetwork: formData.patientHasOutOfNetwork,
          CallRefNo: formData.callRefNo,
          ServiceHistory: formData.serviceHistory,
        };

        const response = await axiosInstance.post(
          "/api/Insurance/dental-benifits",
          payload
        );

        // console.log("Response Data:", response);
        if (response?.data?.status?.isSuccess === true) {
          setFormErrors({});
          handleClear();
          toast.success("Sent To OPD", {
            position: "top-right",
          });
          setSelected([]);
          setDentalBenefitFormOpen(false);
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
    } else {
      // Set errors
      setFormErrors(errors);
    }
  };

  const handleClear = () => {
    setFormData({
      staffName: "",
      dateVerification: null,
      doctorOfficeName: "",
      patientName: "",
      patientDOB: null,
      billingAddress: "",
      subscriberName: "",
      subscriberDob: null,
      subscriberMemID: "",
      repName: "",
      taxID: "",
      providerInOrOut: "",
      insName: "",
      insActiveDate: null,
      termDate: null,
      insMailingAddress: "",
      payorID: "",
      planType: "",
      feeSchedule: "",
      groupName: "",
      group: "",
      annualMax: "",
      annualUsed: "",
      individualFamilyDeduction: "",
      patientHasOutOfNetwork: "",
      callRefNo: "",
      ///////////////////////
      preventive: "",
      basic: "",
      major: "",
      calendarYr: "",
      orthoMax: "",
      serviceHistory: "",
    });
    setSelected({});
  };
  const taxIdDisable = !taxIDValue;
  // console.log('taxIdDisable', taxIdDisable)
  return (
    <Modal
      size="xl"
      show={dentalBenefitFormOpen}
      onHide={() => {
        handleClear();
        setFormErrors({});
        setSendLoading(false);
        setDentalBenefitFormOpen(false);
      }}
      centered
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton>
        <Modal.Title>Dental Benefits Form</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Staff Name <span className="text-danger">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Staff Name"
              value={formData.staffName}
              onChange={(e) => handleInputChange("staffName", e.target.value)}
              isInvalid={!!formErrors.staffName}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.staffName}
            </Form.Control.Feedback>
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.staffName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Rep Name <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Rep Name"
              value={formData.repName}
              onChange={(e) => handleInputChange("repName", e.target.value)}
              isInvalid={!!formErrors.repName}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.repName}
            </Form.Control.Feedback>
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.repName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Date Verification <span className="text-danger">*</span>
            </Form.Label>
            <div className="readOnly">
              <DatePicker
                className={`w-100 ${
                  formErrors.dateVerification ? "is-invalid" : ""
                }`}
                onChange={handledateVerification}
                format="MM/DD/YYYY"
                value={
                  formData.dateVerification
                    ? moment(formData.dateVerification)
                    : null
                }
                allowClear={false}
                // disabled={true}
              />
              {/* {formErrors.dateVerification && (
                        <div className="invalid-feedback d-block">{formErrors.dateVerification}</div>
                     )} */}
            </div>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Tax ID <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Tax ID"
              value={formData.taxID}
              onChange={(e) => handleInputChange("taxID", e.target.value)}
              isInvalid={!!formErrors.taxID}
              disabled={!taxIdDisable}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.taxID}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Clinic Name<span className="text-danger">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Clinic Name"
              value={formData.doctorOfficeName}
              onChange={(e) =>
                handleInputChange("doctorOfficeName", e.target.value)
              }
              disabled={true}
              // isInvalid={!!formErrors.doctorOfficeName}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.doctorOfficeName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>Provider In or Out </Form.Label>
            <Form.Control
              type="text"
              placeholder="Provider In or Out"
              value={formData.providerInOrOut}
              onChange={(e) =>
                handleInputChange("providerInOrOut", e.target.value)
              }
              // isInvalid={!!formErrors.providerInOrOut}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.providerInOrOut}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Billing Address <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Address"
              value={formData.billingAddress}
              onChange={(e) =>
                handleInputChange("billingAddress", e.target.value)
              }
              isInvalid={!!formErrors.billingAddress}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.billingAddress}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Ins Name <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Ins Name"
              value={formData.insName}
              onChange={(e) => handleInputChange("insName", e.target.value)}
              // isInvalid={!!formErrors.insName}
              disabled={true}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.insName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Patient Name <span className="text-danger">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Patient Name"
              value={formData.patientName}
              onChange={(e) => handleInputChange("patientName", e.target.value)}
              // isInvalid={!!formErrors.patientName}
              disabled={true}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.patientName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Ins Active Date <span className="text-danger">*</span>
            </Form.Label>
            <div>
              <DatePicker
                className={`w-100 ${
                  formErrors.insActiveDate ? "is-invalid" : ""
                }`}
                onChange={handleinsActiveDate}
                format="MM/DD/YYYY"
                value={
                  formData.insActiveDate ? moment(formData.insActiveDate) : null
                }
                allowClear={false}
                style={{
                  border: formErrors.insActiveDate
                    ? "1px solid #dc3545"
                    : undefined,
                  borderRadius: 4,
                  height: 38,
                  width: "100%",
                }}
              />
              {formErrors.insActiveDate && (
                <div className="invalid-feedback d-block">
                  {formErrors.insActiveDate}
                </div>
              )}
            </div>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Term Date <span className="text-danger">*</span>
            </Form.Label>
            <div>
              <DatePicker
                className={`w-100 ${formErrors.termDate ? "is-invalid" : ""}`}
                onChange={handletermdate}
                format="MM/DD/YYYY"
                value={formData.termDate ? moment(formData.termDate) : null}
                allowClear={false}
                isInvalid={!!formErrors.termDate}
                style={{
                  border: formErrors.insActiveDate
                    ? "1px solid #dc3545"
                    : undefined,
                  borderRadius: 4,
                  height: 38,
                  width: "100%",
                }}
              />
              {formErrors.termDate && (
                <div className="invalid-feedback d-block">
                  {formErrors.termDate}
                </div>
              )}
            </div>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Patient DOB <span className="text-danger">*</span>
            </Form.Label>
            <div className="readOnly">
              <DatePicker
                className={`w-100 ${formErrors.patientDOB ? "is-invalid" : ""}`}
                onChange={handlepatientDOB}
                format="MM/DD/YYYY"
                value={formData.patientDOB ? moment(formData.patientDOB) : null}
                allowClear={false}
              />
              {/* {formErrors.patientDOB && (
                        <div className="invalid-feedback d-block">{formErrors.patientDOB}</div>
                     )} */}
            </div>
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.patientName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Ins Mailling Address <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Address"
              value={formData.insMailingAddress}
              onChange={(e) =>
                handleInputChange("insMailingAddress", e.target.value)
              }
              disabled={true}
              // isInvalid={!!formErrors.insMailingAddress}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.insMailingAddress}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Subscriber Name <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Subscriber Name"
              value={formData.subscriberName}
              onChange={(e) =>
                handleInputChange("subscriberName", e.target.value)
              }
              // isInvalid={!!formErrors.subscriberName}
              disabled={true}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.subscriberName}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Payer ID <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Payer ID"
              value={formData.payorID}
              onChange={(e) => handleInputChange("payorID", e.target.value)}
              // isInvalid={!!formErrors.payorID}
              disabled={true}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.payorID}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Subscriber DOB <span className="text-danger">*</span>
            </Form.Label>
            <div className="readOnly">
              <DatePicker
                className={`w-100 ${
                  formErrors.subscriberDob ? "is-invalid" : ""
                }`}
                onChange={handlesubscriberDob}
                format="MM/DD/YYYY"
                value={
                  formData.subscriberDob ? moment(formData.subscriberDob) : null
                }
                allowClear={false}
                // disabled={true}
              />
              {/* {formErrors.subscriberDob && (
                        <div className="invalid-feedback d-block">{formErrors.subscriberDob}</div>
                     )} */}
            </div>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Plan Type <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              as="select"
              value={formData.planType} // Ensure you have a gender field in your formData state
              onChange={(e) => handleInputChange("planType", e.target.value)}
              isInvalid={!!formErrors.planType} // Assuming you might also validate gender selection
            >
              {selectPlanType?.map((option, id) => (
                <option key={id} value={option.value}>
                  {option.title}
                </option>
              ))}
            </Form.Control>
            <Form.Control.Feedback type="invalid">
              {formErrors.planType}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Subscriber Member ID<span className="text-danger">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Subscriber Member ID"
              value={formData.subscriberMemID}
              onChange={(e) =>
                handleInputChange("subscriberMemID", e.target.value)
              }
              disabled={true}
              // isInvalid={!!formErrors.subscriberMemID}
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.subscriberMemID}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Form.Label>
              Fee Schedule <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Fee Schedule"
              value={formData.feeSchedule}
              onChange={(e) => handleInputChange("feeSchedule", e.target.value)}
              isInvalid={!!formErrors.feeSchedule}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.feeSchedule}
            </Form.Control.Feedback>
          </Col>
        </Row>
        <Row>
          <Col lg={6} md={6} sm={12} className="mb-3">
            {/* <Row className='my-4'><h4 className='text_color'>Percentage</h4></Row> */}
            <Row className="m-4 align-items-center">
              <Col lg={4} md={4} sm={1} className="">
                <hr
                  className="m-0 p-0 form-label"
                  style={{ height: "0.12rem" }}
                />
              </Col>
              <Col lg={4} md={4} sm={10} className="text-center">
                <h4 className="form-label">Percentage</h4>
              </Col>
              <Col lg={4} md={4} sm={1} className="">
                <hr
                  className="m-0 p-0 form-label"
                  style={{ height: "0.12rem" }}
                />
              </Col>
            </Row>
            <Row className="">
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Preventive % <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Preventive %"
                  value={formData.preventive}
                  onChange={(e) =>
                    handleInputChange("preventive", e.target.value)
                  }
                  isInvalid={!!formErrors.preventive}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.preventive}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Basic % <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Basic %"
                  value={formData.basic}
                  onChange={(e) => handleInputChange("basic", e.target.value)}
                  isInvalid={!!formErrors.basic}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.basic}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Major % <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Major %"
                  value={formData.major}
                  onChange={(e) => handleInputChange("major", e.target.value)}
                  isInvalid={!!formErrors.major}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.major}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Calendar yr/Contract yr <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Calendar yr/Contract yr"
                  value={formData.calendarYr}
                  onChange={(e) =>
                    handleInputChange("calendarYr", e.target.value)
                  }
                  isInvalid={!!formErrors.calendarYr}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.calendarYr}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Ortho Max/Age Limit <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ortho Max/Age Limit"
                  value={formData.orthoMax}
                  onChange={(e) =>
                    handleInputChange("orthoMax", e.target.value)
                  }
                  isInvalid={!!formErrors.orthoMax}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.orthoMax}
                </Form.Control.Feedback>
              </Col>
              {/* /////////////////////////////////// */}
            </Row>
          </Col>
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Row className="mt-1">
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Group Name <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Group Name"
                  value={formData.groupName}
                  onChange={(e) =>
                    handleInputChange("groupName", e.target.value)
                  }
                  isInvalid={!!formErrors.groupName}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.groupName}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Group No. <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Group No."
                  value={formData.group}
                  onChange={(e) => handleInputChange("group", e.target.value)}
                  isInvalid={!!formErrors.group}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.group}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Annual Max <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Annual Max"
                  value={formData.annualMax}
                  onChange={(e) =>
                    handleInputChange("annualMax", e.target.value)
                  }
                  isInvalid={!!formErrors.annualMax}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.annualMax}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Annual Used <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Annual Used"
                  value={formData.annualUsed}
                  onChange={(e) =>
                    handleInputChange("annualUsed", e.target.value)
                  }
                  isInvalid={!!formErrors.annualUsed}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.annualUsed}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Individual/Family Deductible{" "}
                  <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Individual/Family Deductible"
                  value={formData.individualFamilyDeduction}
                  onChange={(e) =>
                    handleInputChange(
                      "individualFamilyDeduction",
                      e.target.value
                    )
                  }
                  isInvalid={!!formErrors.individualFamilyDeduction}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.individualFamilyDeduction}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  Patient Has Out Of Network benefits?{" "}
                  <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  as="select"
                  value={formData.patientHasOutOfNetwork} // Ensure you have a gender field in your formData state
                  onChange={(e) =>
                    handleInputChange("patientHasOutOfNetwork", e.target.value)
                  }
                  isInvalid={!!formErrors.patientHasOutOfNetwork} // Assuming you might also validate gender selection
                >
                  {selectOptions?.map((option, id) => (
                    <option key={id} value={option.value}>
                      {option.title}
                    </option>
                  ))}
                </Form.Control>
                <Form.Control.Feedback type="invalid">
                  {formErrors.patientHasOutOfNetwork}
                </Form.Control.Feedback>
              </Col>
              <Col lg={12} md={12} sm={12} className="mb-3">
                <Form.Label>
                  CALL REF NO# <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="CALL REF NO#"
                  value={formData.callRefNo}
                  onChange={(e) =>
                    handleInputChange("callRefNo", e.target.value)
                  }
                  isInvalid={!!formErrors.callRefNo}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.callRefNo}
                </Form.Control.Feedback>
              </Col>
            </Row>
          </Col>
        </Row>
        <Row>
          <Col lg={12} md={12} sm={12} className="">
            <Form.Label>
              (DPast 5-Years)Service History{" "}
              <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              placeholder="(DPast 5-Years)Service History"
              value={formData.serviceHistory}
              onChange={(e) =>
                handleInputChange("serviceHistory", e.target.value)
              }
              isInvalid={!!formErrors.serviceHistory}
            />
            <Form.Control.Feedback type="invalid">
              {formErrors.serviceHistory}
            </Form.Control.Feedback>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-between">
        {/* <Button onClick={printDocument}>Download as PDF</Button> */}
        <Button
          onClick={() => {
            handleClear();
            setFormErrors({});
            setSendLoading(false);
            setDentalBenefitFormOpen(false);
          }}
        >
          Cancel
        </Button>
        <Button onClick={() => sendToOPD()}>
          {sendLoading ? (
            <>
              Submitting <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
            </>
          ) : (
            <> Save & Submit to OPD</>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DentalBenefitForm;
