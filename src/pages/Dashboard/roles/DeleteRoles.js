import React from 'react'
import { useDispatch } from 'react-redux';
import { fetchRoles } from '../../../redux/roleSlices/GetRolesSlice';
import { toast } from 'react-toastify';
import { Button, Modal } from 'react-bootstrap';
import { RiCloseFill } from 'react-icons/ri';
import { fetchDeleteRole } from '../../../redux/roleSlices/EditOrDeleteSlice';

const DeleteRoles = ({ showDelete, setShowDelete, deleteParams }) => {
   const dispatch = useDispatch();

   const yesDeleteBtn = async () => {
      dispatch(fetchDeleteRole(deleteParams))
         .unwrap()
         .then(() => {
            setShowDelete(false);
            dispatch(fetchRoles());
            toast.success("Role deleted successfully", {
               position: "top-right",
            });
         })
         .catch(() => {
            toast.error("Something is Wrong", {
               position: "top-right",
            });
         });
   };

   return (
      <>
         <Modal
            size="xs"
            show={showDelete}
            className="newModels"
            centered
            aria-labelledby="contained-modal-title-vcenter"
         >
            <Modal.Body className="">
               <div className="d-flex justify-content-between">
                  <h4 className="text-secondary " style={{ fontWeight: "600" }}>
                     Confirmation
                  </h4>
                  <RiCloseFill
                     onClick={() => setShowDelete(false)}
                     style={{ fontSize: "2rem" }}
                     className="text-secondary cursors"
                  />
               </div>
               <h6 className="mt-3">Delete the selected record?</h6>
               <div className="d-flex mt-4 justify-content-around">
                  <Button
                     onClick={() => setShowDelete(false)}
                     className="px-5 "
                     variant="outline-secondary"
                  >
                     Cancel
                  </Button>
                  <Button
                     onClick={() => yesDeleteBtn()}
                     className="px-5 "
                     variant="danger"
                  >
                     Delete
                  </Button>
               </div>
            </Modal.Body>
         </Modal>
      </>
   )
}

export default DeleteRoles