import React from 'react'
import { toast } from "react-toastify";
import { Modal, Button } from 'react-bootstrap'
import axiosInstance from '../../../../../helper/axiosInstance/axiosInstance';
import { useState } from 'react';
import RunningLoader from '../../../../../UI/Loader/RunningLoader';

const RunModal = ({ runModal, setRunModal, runCampData }) => {
   const [isLoading, setIsLoading] = useState(false);

   // console.log('runCampData', runCampData)
   const runCampaign = async () => {
      setIsLoading(true);
      try {
         await axiosInstance
            .post(`/api/Revenue/Run-Campaign?id=${runCampData.id}&run=true`)
            .then((res) => {
               if (res.status === 200) {
                  setIsLoading(false);
                  setRunModal(false)
                  toast.success(res.data, {
                     position: "top-right",
                  });
               }
            })

      } catch (error) {
         console.error(error)
         toast.error("Something went wrong", {
            position: "top-right",
         });
      } finally {
         setIsLoading(false);
      }
   }

   return (
      <Modal
         size="md"
         show={runModal}
         onHide={() => setRunModal(false)}
         centered
         className=""
         aria-labelledby="contained-modal-title-vcenter"
      >
         <Modal.Header closeButton>
            <Modal.Title > <h5 className='mb-0'> Run Campaign </h5></Modal.Title>
         </Modal.Header>
         <Modal.Body className="text-center">
            {/* <h5>Sending request to GHL.<RunningLoader fontSize={"1.25rem"} width={"1.75rem"} /> </h5> */}
            {isLoading ?
               (<h5>Sending request to GHL.<RunningLoader fontSize={"1.35rem"} width={"0.75rem"} /> </h5>)
               : (<h5>Are you sure you want to run {runCampData?.name} Campaign</h5>)}
         </Modal.Body>

         <Modal.Footer className="d-flex justify-content-between">
            <Button
               disabled={isLoading}
               onClick={() => setRunModal(false)}
            >
               No
            </Button>
            <Button onClick={() => runCampaign()} disabled={isLoading}>
               Yes
            </Button>
         </Modal.Footer>
      </Modal>
   )
}

export default RunModal