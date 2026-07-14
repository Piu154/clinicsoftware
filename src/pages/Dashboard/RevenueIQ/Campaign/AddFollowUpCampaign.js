import React, { useEffect, useMemo } from "react";
import { Formik } from "formik";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Select } from "antd";
import {
  SelectTextInput,
  TextInput,
} from "../../../../components/common/inputField";
import {
  initialValues,
  validationSchema,
} from "../../../../components/models/AddCampaignModel";
import {
  fetchAddEditCampaign,
  fetchPatientFollowUp,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import { toast } from "react-toastify";
import { useContext } from "react";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import RunningLoader from "../../../../UI/Loader/RunningLoader";

const selectOptions = [
  { value: "", title: "Select Any" },
  { value: "Patient Follow-ups", title: "Patient Follow-ups" },
  { value: "General", title: "General" },
  { value: "Holiday", title: "Holiday" },
  { value: "Post-op", title: "Post-op" },
];

const AddFollowUpCampaign = ({
  showFollowUpCampaign,
  setShowFollowUpCampaign,
}) => {
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const { isLoadingAddEditCampaign } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );
  const { addTagData } = useSelector((state) => state.addTagSlices);

  // Fetch tags for the current clinic whenever it changes
  useEffect(() => {
    if (inputFields) {
      dispatch(fetchAddTag({ clinicId: inputFields, Inactive: false }));
    }
  }, [inputFields]);

  // Build tag dropdown options filtered to current clinic — same pattern as CampaignEdit
  const tagOptions = useMemo(() => {
    if (!Array.isArray(addTagData)) return [];
    const seen = new Set();
    return addTagData
      .filter((tag) => {
        const valid =
          tag.isActive && (tag.clinicId === inputFields || tag.clinicId === 0);
        if (valid && !seen.has(tag.tagName)) {
          seen.add(tag.tagName);
          return true;
        }
        return false;
      })
      .map((tag) => ({
        label: tag.tagName,
        value: tag.tagName,
        id: tag.id,
      }));
  }, [addTagData, inputFields]);
  // console.log("tagOptions", tagOptions);

  const handleSubmit = (values, { resetForm }) => {
    const finalValues = {
      Name: values.campaignName,
      CampaignRemarks: values.selectCampaign,
      clinicid: inputFields,
      Tags: values.tag,
      // StartDate: selectedStartDate,
      // EndDate: selectedEndDate,
    };

    dispatch(fetchAddEditCampaign(finalValues))
      .unwrap()
      .then(() => {
        resetForm();
        toast.success("Campaign successfully", {
          position: "top-right",
        });
        dispatch(fetchPatientFollowUp(inputFields));
        resetForm();
        setShowFollowUpCampaign(false);
      })
      .catch(() => {
        toast.error("Some thing is wrong", {
          position: "top-right",
        });
      });
  };

  return (
    <>
      <Modal
        size="md"
        show={showFollowUpCampaign}
        onHide={() => setShowFollowUpCampaign(false)}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add New Campaign</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              setFieldValue,
              isSubmitting,
            }) => (
              <Form onSubmit={handleSubmit}>
                <Row className="my-2">
                  <Col lg={12} md={12} sm={12}>
                    <TextInput
                      name="campaignName"
                      type="text"
                      placeholder="New Campaign Name"
                      display="New Campaign Name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.campaignName}
                      error={errors.campaignName}
                      touched={touched.campaignName}
                      required
                    />
                  </Col>
                  <Col lg={12} md={12} sm={12}>
                    <SelectTextInput
                      name="selectCampaign"
                      type="text"
                      placeholder="Select Any"
                      display="Select a Campaign to create from"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.selectCampaign}
                      error={errors.selectCampaign}
                      touched={touched.selectCampaign}
                      required
                      list={selectOptions}
                    />
                  </Col>
                  <Col lg={12} md={12} sm={12} className="mb-3">
                    <Form.Label className="mb-1">
                      Tag <span className="text-danger">*</span>
                    </Form.Label>
                    <Select
                      mode="tags"
                      allowClear
                      style={{ width: "100%" }}
                      placeholder="Select or Type Tag"
                      value={values.tag ? [values.tag] : []}
                      options={tagOptions}
                      status={touched.tag && errors.tag ? "error" : ""}
                      onChange={(vals) => {
                        setFieldValue("tag", vals?.[0] || "");
                      }}
                      onBlur={handleBlur}
                      maxTagCount={1}
                    />
                    {touched.tag && errors.tag && (
                      <div
                        className="text-danger"
                        style={{ fontSize: "0.85rem" }}
                      >
                        {errors.tag}
                      </div>
                    )}
                  </Col>
                </Row>
                <Row className="">
                  <Col lg={12} className="d-flex justify-content-center">
                    <Button
                      onClick={(e) => {
                        if (isLoadingAddEditCampaign) {
                          e.preventDefault();
                        }
                      }}
                      type="submit"
                      className="ne_btn ne_btn_primary"
                      style={{ width: "12rem" }}
                    >
                      {isLoadingAddEditCampaign ? (
                        <>
                          Submitting
                          <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                        </>
                      ) : (
                        "Submit"
                      )}
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddFollowUpCampaign;
