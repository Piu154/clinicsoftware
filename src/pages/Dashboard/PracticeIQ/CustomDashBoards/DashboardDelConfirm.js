import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchCustomDashboard } from "../../../../redux/CustomDashboardSlice/CustomDashSlice";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { Button, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import { useState } from "react";

const DashboardDelConfirm = ({ dashDelConfirm, setDashDelConfirm, delCustomBoard, setDelCustomBoard }) => {
    const dispatch = useDispatch();
    const navigation = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const handleDeleteDashboard = async () => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.delete(
                `/api/dashboard/delete-dashboard?did=${delCustomBoard.id}`
            );
            // console.log('response', response)
            if (response?.status === 200) {
                setIsLoading(false);
                dispatch(fetchCustomDashboard());
                toast.success("Dashboard Remove Succesfully", {
                    position: "top-right",
                });
                {
                    window.location.pathname ===
                        `/dashboard/${delCustomBoard?.name
                            .replace(/\s+/g, "-")
                            .toLowerCase()}` && navigation("/dashboard");
                }
                setDelCustomBoard({})
                setDashDelConfirm(false);
            } else {
                toast.error("Dashboard Remove Failed", {
                    position: "top-right",
                });
                setIsLoading(false);
            }
        } catch (error) {
            console.log("error", error);
            setIsLoading(false);
            toast.error("An Error Occured", {
                position: "top-right",
            });
        }
        // setSelectedCustomDashboard(matchedCustomBoard);
    };

    return (
        <div>
            <Modal
                size="md"
                show={dashDelConfirm}
                onHide={() => setDashDelConfirm(false)}
                centered
                className=""
                aria-labelledby="contained-modal-title-vcenter"
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        {" "}
                        <h5 className="mb-0"> Delete Dashboard</h5>
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">
                    <h5>
                        Are you sure you want to delete {delCustomBoard.name}{" "}
                        dashboard? This action cannot be undone.
                    </h5>
                </Modal.Body>

                <Modal.Footer className="d-flex justify-content-between">
                    <Button className="" onClick={() => setDashDelConfirm(false)}>
                        No
                    </Button>
                    <Button className="" onClick={() => handleDeleteDashboard()}>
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
    );
};

export default DashboardDelConfirm;
