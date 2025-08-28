import React, { useContext, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { IoIosClose, IoMdRemoveCircleOutline } from "react-icons/io";
import Help from "../../../../components/common/HelpMessage";
import { BsThreeDots, BsCalendar } from "react-icons/bs";
import { Menu, Dropdown, Tooltip } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import {
  fetchCustomDashboard,
  fetchCustomDashboardData,
} from "../../../../redux/CustomDashboardSlice/CustomDashSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import AddKPI from "./AddKPI";
import Skeleton from "react-loading-skeleton";
import KPIDataModal from "./KPIDataModal";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { MdModeEditOutline, MdOutlineModeEditOutline } from "react-icons/md";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { useNavigate } from "react-router-dom";

const rowStyle = {
  backgroundColor: "rgb(238, 240, 245)",
  padding: "1rem 0rem",
  border: "1px solid #d2d0d0",
  borderRadius: "0.25rem",
};

const CustomDashboard = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const [updatedName, setUpdatedName] = useState("");
  const [validationError, setValidationError] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [dataShow, setDataShow] = useState(false);
  const [openKPI, setOpenKPI] = useState(false);
  const [kpiID, setkpiID] = useState(0);
  const [toggle, setToggle] = useState(false);
  const {
    inputFields,
    startDate,
    endDate,
    selectedCustomDashboard,
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
  } = useContext(Context);
  const { CustomDashBoardData, isLoadingCustomDashBoardData } = useSelector(
    (state) => state.CustomDashboardSlice
  );
  // console.log('CustomDashBoardData', CustomDashBoardData)
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  useEffect(() => {
    setToggle(false);
    setUpdatedName(selectedCustomDashboard.name);
  }, [selectedCustomDashboard.name]);

  const handleSubmit = async () => {
    // console.log("--------------------")
    if (updatedName !== "") {
      setValidationError(false);
      setLoadingEdit(true);
      // setNewDashboardModal(false); // Close modal on successful validation and submission
      try {
        const finalValues = {
          Name: updatedName,
          UID: selectedCustomDashboard.uid,
          Id: selectedCustomDashboard.id,
        };
        // console.log('finalValues', finalValues)
        const response = await axiosInstance.post(
          "/api/dashboard/upsert-dashboard",
          finalValues
        );
        console.log("response", response);
        if (response?.status === 200) {
          dispatch(fetchCustomDashboard());
          navigation("/dashboard/PracticeIQ");
          setLoadingEdit(false);
          toast.success("Dashboard Update Succesfully", {
            position: "top-right",
          });
        } else {
          toast.error("Dashboard Update Failed", {
            position: "top-right",
          });
          setLoadingEdit(false);
        }
      } catch (error) {
        setLoadingEdit(false);
        toast.error("An Error Occured", {
          position: "top-right",
        });
      }
    } else {
      setValidationError(true);
    }
  };

  const removeKPI = async (item) => {
    try {
      console.log("-----------------");
      const response = await axiosInstance.delete(
        `/api/dashboard/delete-kpidata?did=${selectedCustomDashboard.id}&kid=${item.id}&clinicid=${inputFields}`
      );

      console.log("response-------", response);
      if (response?.request?.status === 200) {
        dispatch(
          fetchCustomDashboardData({
            dashID: selectedCustomDashboard.id,
            clinicID: inputFields,
            startDate: startDate,
            endDate: endDate,
          })
        );
        toast.success("KPI Remove Succesfully", {
          position: "top-right",
        });
      } else {
        toast.error("KPI Remove Failed", {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error("An Error Occured", {
        position: "top-right",
      });
    }
  };

  const kpiModalView = (item) => {
    setkpiID(item);
    setDataShow(true);
  };
  return (
    <>
      <Container>
        <Row>
          <Col lg={6} md={6} sm={6}>
            <FilterDashboard />
          </Col>
          <Col
            lg={6}
            md={6}
            sm={6}
            className="d-flex justify-content-end align-items-center"
          >
            {!toggle ? (
              <>
                <Button onClick={() => setToggle(!toggle)}>
                  {" "}
                  Edit
                  <MdModeEditOutline
                    style={{ fontSize: "1rem", marginLeft: "0.65rem" }}
                  />
                </Button>
              </>
            ) : (
              <>
                <Button onClick={() => setToggle(!toggle)}>
                  Edit
                  <MdOutlineModeEditOutline
                    style={{ fontSize: "1rem", marginLeft: "0.65rem" }}
                  />
                </Button>
              </>
            )}
          </Col>
        </Row>

        {toggle ? (
          <div>
            <Row
              className="rounded mt-1"
              style={{
                backgroundColor: "rgb(238, 240, 245)",
                padding: "0.55rem 0rem",
                border: "1px solid #d2d0d0",
              }}
            >
              <Col lg={6} md={6} sm={6} className="d-flex align-items-center">
                <h6 className="mb-0"> Name </h6> &nbsp; &nbsp;
                <Form.Control
                  type="text"
                  placeholder="Tab Name"
                  className="fit"
                  style={{ width: "40%" }}
                  //  value={updatedName}
                  defaultValue={updatedName}
                  onChange={(e) => setUpdatedName(e.target.value)}
                />
                {validationError && (
                  <div style={{ color: "red", marginLeft: "0.5rem" }}>
                    Please Enter a Name.
                  </div>
                )}
              </Col>
              <Col
                lg={6}
                md={6}
                className="d-flex justify-content-end align-items-center"
              >
                <Button
                  className="w-25 rounded-pill mr-2"
                  onClick={() => setOpenKPI(true)}
                >
                  Add KPI
                </Button>
                <Button
                  className="w-25 rounded-pill mr-2"
                  onClick={handleSubmit}
                >
                  {loadingEdit ? (
                    <>
                      Saving
                      <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                    </>
                  ) : (
                    <>Save</>
                  )}
                </Button>
                <IoIosClose
                  style={{ fontSize: "1.9rem", cursor: "pointer" }}
                  onClick={() => setToggle(false)}
                />
              </Col>
            </Row>
          </div>
        ) : null}

        {/* -------------------------------------------------------- */}
        <Row className="mt-3" style={toggle ? rowStyle : null}>
          <Row className="basic_card">
            {isLoadingCustomDashBoardData ? (
              <Skeleton
                count={15}
                style={{ height: "2rem" }}
                baseColor="#f7f7f7"
                highlightColor="#D4D4D8"
                width="100%"
              />
            ) : CustomDashBoardData?.length > 0 ? (
              CustomDashBoardData?.map((item, id) => (
                <Col lg={3} md={3} sm={6} className="mb-3" key={id}>
                  <div className="p-2 justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                    <div className="w-100">
                      {toggle ? (
                        <div className="d-flex justify-content-end">
                          <Tooltip placement="top" title="Remove KPI">
                            <IoMdRemoveCircleOutline
                              className="h5 cursors remove_icon"
                              onClick={() => removeKPI(item)}
                            />
                          </Tooltip>
                        </div>
                      ) : null}
                      <BsCalendar className="cal_icon dash_icon" />
                      <div className="details mt-2">
                        <div className="d-flex justify-content-between my-3">
                          <p className="progress_heading text_color">
                            {item?.name}
                          </p>
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: <span>Set Goal</span>,
                                    key: "0",
                                  },
                                  {
                                    label: <span>Add to Home Page</span>,
                                    key: "1",
                                  },
                                  {
                                    label: <span>Show Detail Panel</span>,
                                    key: "3",
                                  },
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          helpMsg(
                                            `Total ${item?.name} for the time range being viewed`
                                          )
                                        }
                                      >
                                        Help{" "}
                                      </div>
                                    ),
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="text_color cursors" />
                          </Dropdown>
                        </div>
                        <h4
                          className="amt_data cursors"
                          onClick={() => kpiModalView(item)}
                        >
                          {item?.count}
                        </h4>
                      </div>
                    </div>
                  </div>
                </Col>
              ))
            ) : (
              <div className="w-100">
                <h3 className="my-5 text-center text_color">
                  No KPI Available
                </h3>
              </div>
            )}
          </Row>
        </Row>
      </Container>
      <KPIDataModal
        kpiID={kpiID}
        dataShow={dataShow}
        setDataShow={setDataShow}
      />
      <Help
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
      <AddKPI openKPI={openKPI} setOpenKPI={setOpenKPI} />
    </>
  );
};

export default CustomDashboard;
