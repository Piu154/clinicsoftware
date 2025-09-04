import React, { useEffect, useState } from "react";
import { Button, Modal, Table } from "react-bootstrap";
import { AiOutlineEye } from "react-icons/ai";
import ViewProviderModal from "./ViewProviderModal";
import {
  fetchOperatories,
  fetchProviders,
  fetchDefaultOperatorFalse,
  fetchDefaultOperatorTrue,
  fetchDefaultProviderFalse,
  fetchDefaultProviderTrue,
} from "../../../redux/operatoriesSlice/OperatoriesSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppointmentSlots } from "../../../redux/clinicsSlice/ClinicsSlice";
import Skeleton from "react-loading-skeleton";
import { Checkbox, Tooltip } from "antd";
import { toast } from "react-toastify";
import { AiOutlineInfoCircle } from "react-icons/ai";

const ClinicsModel = ({ show, dataModel, setShow, clinicName }) => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [viewData, setViewData] = useState(false);
  const [yes, setYes] = useState([]);
  const [proTrue, setProTrue] = useState([]);

  const { operatories, providers, isLoading } = useSelector(
    (state) => state.operatoriesList
  );

  useEffect(() => {
    const totalTrue =
      operatories && operatories?.filter((el) => el?.default === true);
    // console.log("totalTrue", totalTrue);
    setYes(totalTrue);

    const TotalProTrue =
      providers && providers?.filter((el) => el?.default === true);
    setProTrue(TotalProTrue);
  }, [operatories, providers]);
  useEffect(() => {
    if (show && dataModel?.id) {
      if (dataModel.title?.toLowerCase().includes("operatory")) {
        dispatch(fetchOperatories(dataModel.id));
      }
      if (dataModel.title?.toLowerCase().includes("provider")) {
        dispatch(fetchProviders(dataModel.id));
      }
    }
  }, [show, dataModel, dispatch]);

  // console.log("operatoriesDefaultTrue", operatoriesDefaultTrue);
  const onChange = async (e, item) => {
    if (e.target.checked === true) {
      // if (yes != true) {
      dispatch(fetchDefaultOperatorTrue(item))
        // console.log(" item",  item)
        .unwrap()
        .then((res) => {
          dispatch(fetchOperatories(dataModel.id));
          toast.success("Default operatory set successfully", {
            position: "top-right",
          });
        });
      // } else {
      //   console.log("popUp");
      // }
    }
    if (e.target.checked === false) {
      dispatch(fetchDefaultOperatorFalse(item))
        .unwrap()
        .then((res) => {
          dispatch(fetchOperatories(dataModel.id));
          toast.success("Default operatory removed successfully!", {
            position: "top-right",
          });
        });
    }
  };

  const providersChange = async (e, item) => {
    if (e.target.checked === true) {
      dispatch(fetchDefaultProviderTrue(item))
        .unwrap()
        .then((res) => {
          dispatch(fetchProviders(dataModel.id));
          toast.success("Default provider set successfully", {
            position: "top-right",
          });
        });
    }
    if (e.target.checked === false) {
      dispatch(fetchDefaultProviderFalse(item))
        .unwrap()
        .then((res) => {
          dispatch(fetchProviders(dataModel.id));
          toast.success("Default provider remove", {
            position: "top-right",
          });
        });
    }
  };

  const viewHandler = async (item) => {
    setShowModal(true);
    setViewData(item);
    dispatch(fetchAppointmentSlots(item));
  };

  return (
    <>
      <Modal
        show={show}
        onHide={() => setShow(false)}
        size={dataModel.title === "Operatory" ? "md" : "lg"}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {dataModel.title === "Operatory"
              ? `Active Operatories: ${dataModel?.clinicName} `
              : `Active Providers: ${dataModel?.clinicName}`}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <>
            {isLoading ? (
              <div className="text-center mt-2">
                <Skeleton
                  count={6}
                  style={{ height: "2rem" }}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
                />
              </div>
            ) : (
              <Table striped bordered hover>
                <thead className="text-center">
                  <tr>
                    {dataModel.title === "Operatory" && (
                      <>
                        <th>Id</th>
                        <th>Name</th>
                        <th className="d-flex justify-content-center align-items-center">
                          Default
                          <Tooltip
                            placement="top"
                            title="This is the default Operatories against which appointments will happen from front end, You can keep only 1 active Operatories"
                          >
                            <AiOutlineInfoCircle className="icon_default ml-1" />
                          </Tooltip>
                        </th>

                        {/* <th>Active</th> */}
                      </>
                    )}
                    {dataModel.title === "Provider" && (
                      <>
                        <th>Provider Id</th>
                        <th>Name</th>
                        <th className="d-flex align-items-center">
                          Default
                          <Tooltip
                            placement="top"
                            title="This is the default Provider against which appointments will happen from front end, You can keep only 1 active Provider"
                          >
                            <AiOutlineInfoCircle className="icon_default ml-1" />
                          </Tooltip>
                        </th>
                        {/* <th>Slots</th> */}
                      </>
                    )}
                    <></>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {dataModel.title === "Operatory" && (
                    <>
                      {operatories &&
                        operatories?.map((items, index) => (
                          <tr key={index}>
                            <td>{items.dentalOperatoryId}</td>
                            <td>{items.operatoryName}</td>
                            <td>
                              {yes.length === 0 ? (
                                <Checkbox
                                  defaultChecked={
                                    items.default === true ? true : false
                                  }
                                  onChange={(e) => onChange(e, items)}
                                ></Checkbox>
                              ) : (
                                <Checkbox
                                  defaultChecked={items.default}
                                  disabled={
                                    items.default === false ||
                                    items.default === null
                                      ? true
                                      : false
                                  }
                                  onChange={(e) => onChange(e, items)}
                                ></Checkbox>
                              )}
                            </td>
                          </tr>
                        ))}
                    </>
                  )}
                  {dataModel.title === "Provider" && (
                    <>
                      {providers &&
                        providers?.map((item, index) => (
                          <tr key={index}>
                            <td>{item.dentalProviderId}</td>
                            <td>{item.providerName}</td>
                            <td>
                              {proTrue.length === 0 ? (
                                <Checkbox
                                  defaultChecked={
                                    item.default === true ? true : false
                                  }
                                  onChange={(e) => providersChange(e, item)}
                                ></Checkbox>
                              ) : (
                                <Checkbox
                                  defaultChecked={item.default}
                                  disabled={
                                    item.default === false ||
                                    item.default === null
                                      ? true
                                      : false
                                  }
                                  onChange={(e) => providersChange(e, item)}
                                ></Checkbox>
                              )}
                              {/* <Checkbox
                              defaultChecked={item.default}
                              onChange={(e) => providersChange(e, item)}
                            ></Checkbox> */}
                            </td>
                            {/* <td className="text-center">
                              <div className="d-flex align-items-center justify-content-center gap-2">
                                <AiOutlineEye
                                  data-tip
                                  data-for="ViewAppointmentSlots"
                                  onClick={() => viewHandler(item)}
                                  className="eye_view_provider cursors"
                                />
                                <Tooltip
                                  id="ViewAppointmentSlots"
                                  place="right"
                                  type="dark"
                                  effect="solid"
                                >
                                  View Appointment Slots
                                </Tooltip>
                              </div>
                            </td> */}
                          </tr>
                        ))}
                    </>
                  )}
                </tbody>
              </Table>
            )}
          </>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <ViewProviderModal
        showModal={showModal}
        setShowModal={setShowModal}
        viewData={viewData}
        clinicsData={dataModel}
      />
    </>
  );
};

export default ClinicsModel;
