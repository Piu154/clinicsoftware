import React from "react";
import { Modal, Button } from "react-bootstrap";
import { useState } from "react";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import { toast } from "react-toastify";
import RunningLoader from "../../../../UI/Loader/RunningLoader";

const ConfirmationModal = ({ confirmModal, setConfirmModal, sync, id }) => {
  const [isLoading, setIsLoading] = useState(false);

  //   console.log("sync", sync);
  const handelSyncProvider = async () => {
    setIsLoading(true);
    await axiosInstance
      .post(`/api/Clinic/sync-providers?ClinicId=${id}`)
      .then((res) => {
        // console.log('res', res)
        if (res.data === "Success") {
          toast.success("Providers/Operatories Synced Successfully", {
            position: "top-right",
          });
          setConfirmModal(false);
          setIsLoading(false);
        } else {
          // console.log('res', res)
          toast.error(res.data, {
            position: "top-right",
          });
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.log("err", err);
        setIsLoading(false);
        toast.error("Failed to Sync Providers", {
          position: "top-right",
        });
      });
  };

  const handelSyncSchedule = async () => {
    setIsLoading(true);
    await axiosInstance
      .get(`/api/clinic/sync-schedules?id=${id}`)
      .then((res) => {
        //  console.log('res', res)
        if (res.data === "Success") {
          toast.success("Schedules Synced Successfully", {
            position: "top-right",
          });
          setConfirmModal(false);
          setIsLoading(false);
        } else {
          // console.log('res', res)
          toast.error("Failed to Sync Schedules", {
            position: "top-right",
          });
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.log("err", err);
        setIsLoading(false);
        toast.error("Failed to Sync Schedules", {
          position: "top-right",
        });
      });
  };

  const handelSyncDocCategory = async () => {
    setIsLoading(true);
    await axiosInstance
      .get(`/api/Clinic/sync-doccategory/${id}`)
      .then((res) => {
        // console.log('res', res)
        if (res?.data?.status?.isSuccess === true) {
          toast.success("Doc Category Synced Successfully", {
            position: "top-right",
          });
          setConfirmModal(false);
          setIsLoading(false);
        } else {
          // console.log('res', res)
          toast.error("Failed to Sync Doc Category ", {
            position: "top-right",
          });
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.log("err", err);
        setIsLoading(false);
        toast.error("An Error Occured", {
          position: "top-right",
        });
      });
  };

  return (
    <Modal
      size="md"
      // style={{ height: "500px" }}
      show={confirmModal}
      onHide={() => setConfirmModal(false)}
      centered
      className=""
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton style={{ borderBottom: "none" }}>
        <Modal.Title>
          {" "}
          <h4 className="mb-0" style={{ fontSize: "1rem" }}>
            {" "}
            Sync {sync}
          </h4>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body
        className="text-center"
        style={{ fontSize: "20px", marginTop: "20px" }}
      >
        <p>Are you sure you want to sync? </p>
      </Modal.Body>

      <Modal.Footer
        className="d-flex justify-content-between"
        style={{ borderTop: "none" }}
      >
        <Button
          className="ne_btn ne_btn_primary"
          onClick={() => setConfirmModal(false)}
        >
          Cancel
        </Button>
        {sync === "Provider/Operatory" ? (
          <Button
            className="ne_btn ne_btn_primary"
            onClick={() => handelSyncProvider()}
          >
            {isLoading ? (
              <>
                Syncing
                <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
              </>
            ) : (
              <>Yes</>
            )}
          </Button>
        ) : (
          <>
            {sync === "Schedule" ? (
              <Button
                className="ne_btn ne_btn_primary"
                onClick={() => handelSyncSchedule()}
              >
                {isLoading ? (
                  <>
                    Syncing
                    <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                  </>
                ) : (
                  <>Yes</>
                )}
              </Button>
            ) : (
              <Button
                className="ne_btn ne_btn_primary"
                onClick={() => handelSyncDocCategory()}
              >
                {isLoading ? (
                  <>
                    Syncing
                    <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                  </>
                ) : (
                  <>Yes</>
                )}
              </Button>
            )}
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmationModal;
