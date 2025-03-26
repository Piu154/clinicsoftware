import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { fetchClinicFormsForClinics } from "../../../../redux/clinicsSlice/ClinicsSlice";

const DeleteForms = ({ openDelete, setOpenDelete, clinicId, selectedData, setSelectedData }) => {
   const dispatch = useDispatch();
   const [isLoading, setIsLoading] = useState(false);
   // console.log("delCustomBoard", delCustomBoard);
   const handleDeleteForm = async () => {
      try {
         setIsLoading(true);
         const response = await axiosInstance.delete(
            `/api/Clinic/${clinicId}/delete-form/${selectedData.id}`
         );
         // console.log('response', response.data?.status?.isSuccess)
         if (response?.data?.status?.isSuccess === true) {
            dispatch(fetchClinicFormsForClinics(clinicId))
            setIsLoading(false);
            setOpenDelete(false)
            setSelectedData({})
            toast.success("Form deleted Succesfully", {
               position: "top-right",
            });
         } else {
            toast.error("Failed to delete Form", {
               position: "top-right",
            });
         }
      } catch (error) {
         console.log("error", error);
         toast.error("An Error Occured", {
            position: "top-right",
         });
      } finally {
         setIsLoading(false);
      }
   };

   return (
      <div>
         <Modal
            size="md"
            show={openDelete}
            onHide={() => {
               setSelectedData({})
               setOpenDelete(false)
            }}
            centered
            className=""
            aria-labelledby="contained-modal-title-vcenter"
         >
            <Modal.Header closeButton>
               <Modal.Title>
                  {" "}
                  <h5 className="mb-0"> Delete Form</h5>
               </Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
               <h5>
                  Are you sure you want to delete {selectedData.formName}{" "}
                  Form?
               </h5>
            </Modal.Body>

            <Modal.Footer className="d-flex justify-content-between">
               <Button className="ne_btn ne_btn_primary" onClick={() => {
                  setSelectedData({})
                  setOpenDelete(false)
               }}>
                  No
               </Button>
               <Button className="ne_btn ne_btn_primary" onClick={() => handleDeleteForm()}>
                  {isLoading ? (
                     <>
                        Deleting
                        <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                     </>
                  ) : (
                     <>Yes</>
                  )}
               </Button>
            </Modal.Footer>
         </Modal>
      </div>
   )
}

export default DeleteForms
