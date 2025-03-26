import React from "react";
import { Formik } from "formik";
import { Form, Button, Col, Modal, Row } from "react-bootstrap";
import {
   TextInput,
} from "../../../components/common/inputField";
import {
   validationSchema,
} from "../../../components/models/editTemplateModel";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchEditTemplate, fetchSms } from "../../../redux/smsSlice/smsSlice";
import RunningLoader from "../../../UI/Loader/RunningLoader";


const EditTemplate = ({ showEdit, setShowEdit, modifyId }) => {
   const dispatch = useDispatch();

   const { isLoadingEditSms } = useSelector((state) => state.smsList);

   // console.log('modifyId', modifyId)
   const EditTemplateSubmit = (values, { resetForm }) => {
      const finalValues = {
         Id: modifyId.id,
         TemplateName: values.templateName,
         TemplateMessage: values.templateMessage

      };
      dispatch(fetchEditTemplate(finalValues))
         .unwrap()
         .then(() => {
            resetForm();
            setShowEdit(false);
            toast.success("Template updated successfully", {
               position: "top-right",
            });
            dispatch(fetchSms());
         })
         .catch(() => {
            toast.error("Some thing is wrong", {
               position: "top-right",
            });
         });
   };

   const handleClose = () => setShowEdit(false);
   return (
      <div>
         <Modal
            size="lg"
            show={showEdit}
            onHide={handleClose}
            className=""
            centered
            aria-labelledby="contained-modal-title-vcenter"
         >
            <Modal.Header closeButton>
               <Modal.Title>Edit Template</Modal.Title>
            </Modal.Header>
            <Modal.Body className="mb-2">
               <Formik
                  initialValues={modifyId}
                  validationSchema={validationSchema}
                  onSubmit={EditTemplateSubmit}
               >
                  {({
                     values,
                     errors,
                     touched,
                     handleChange,
                     handleBlur,
                     handleSubmit,
                  }) => (
                     <Form onSubmit={handleSubmit}>
                        <Row className="my-1">
                           <Col lg={12}>
                              <TextInput
                                 name="templateName"
                                 type="templateName"
                                 placeholder="Template Title"
                                 display="Template Title"
                                 onChange={handleChange}
                                 onBlur={handleBlur}
                                 value={values.templateName}
                                 error={errors.templateName}
                                 touched={touched.templateName}
                                 required
                              />
                           </Col>
                           <Col lg={12}>
                              <TextInput
                                 name="templateMessage"
                                 type="text"
                                 placeholder="Template Message"
                                 display="Template Message"
                                 onChange={handleChange}
                                 onBlur={handleBlur}
                                 value={values.templateMessage}
                                 error={errors.templateMessage}
                                 touched={touched.templateMessage}
                                 required
                              />
                           </Col>
                        </Row>
                        <Row className="justify-content-center">
                           <Col lg={6}>
                              <Button
                                 type="submit"
                                 className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                              >
                                 {isLoadingEditSms ? (<>
                                    Submitting <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                                 </>) : "Submit"}
                              </Button>
                           </Col>
                        </Row>
                     </Form>
                  )}
               </Formik>
            </Modal.Body>
         </Modal>
      </div>
   );
};

export default EditTemplate;
