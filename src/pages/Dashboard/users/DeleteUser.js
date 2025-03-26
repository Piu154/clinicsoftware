import React from 'react'
import { fetchDeleteUser } from '../../../redux/getUsers/EditUsersSlice';
import { fetchUsers } from '../../../redux/getUsers/getUsersSlice';
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify";
import { RiCloseFill } from "react-icons/ri";
import { Button, Modal } from 'react-bootstrap';

const DeleteUser = ({ showDelete, setShowDelete, modify }) => {
   const dispatch = useDispatch();

   const yesDeleteBtn = async () => {
      dispatch(fetchDeleteUser(modify))
         .unwrap()
         .then(() => {
            setShowDelete(false);
            dispatch(fetchUsers());
            toast.success("User deleted successfully", {
               position: "top-right",
            });
         })
         .catch((error) => {
            toast.error("Something is Wrong", {
               position: "top-right",
            });
         });
   };

   return (
      <div>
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
      </div>
   )
}

export default DeleteUser