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

const IN_USE_TOOLTIP = (
  <div style={{ maxWidth: 280 }}>
    <p style={{ marginBottom: 6, fontWeight: 600 }}>
      Active/Inactive status depends on the IsHidden setting in Open Dental.
    </p>
    <p style={{ marginBottom: 6 }}>
      If an operatory is showing as inactive, it means the operatory is marked
      as hidden in Open Dental.
    </p>
    <p style={{ marginBottom: 4, fontWeight: 600 }}>
      To make the operatory active again:
    </p>
    <ol style={{ paddingLeft: 16, marginBottom: 0 }}>
      <li>Open the operatory in Open Dental.</li>
      <li>Uncheck the IsHidden checkbox (IsHidden = false).</li>
      <li>Save the changes.</li>
      <li>Sync the operatories and providers again.</li>
    </ol>
    <p style={{ marginTop: 6, marginBottom: 0 }}>
      After syncing, the operatory will be shown as active in the application.
    </p>
  </div>
);

const ClinicsModel = ({ show, dataModel, setShow, clinicName }) => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [viewData, setViewData] = useState(false);
  const [yes, setYes] = useState([]);
  const [proTrue, setProTrue] = useState([]);

  const { operatories, providers, isLoading } = useSelector(
    (state) => state.operatoriesList
  );
  // console.log("operatories", operatories);

  useEffect(() => {
    const totalTrue =
      operatories && operatories?.filter((el) => el?.default === true);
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

  const onChange = async (e, item) => {
    if (e.target.checked === true) {
      dispatch(fetchDefaultOperatorTrue(item))
        .unwrap()
        .then((res) => {
          dispatch(fetchOperatories(dataModel.id));
          toast.success("Default operatory set successfully", {
            position: "top-right",
          });
        });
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
      {/* Blue tick style for disabled+checked In Use checkbox */}
      <style>{`
        .in-use-checkbox .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner {
          background-color: #1890ff !important;
          border-color: #1890ff !important;
        }
        .in-use-checkbox .ant-checkbox-disabled.ant-checkbox-checked .ant-checkbox-inner::after {
          border-color: #ffffff !important;
        }
        .in-use-checkbox .ant-checkbox-disabled .ant-checkbox-inner {
          background-color: #ffffff;
          border-color: #d9d9d9;
        }
      `}</style>

      <Modal show={show} onHide={() => setShow(false)} size="lg">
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
                        <th className="text-center">
                          <div className="d-flex justify-content-center align-items-center">
                            Default
                            <Tooltip
                              placement="top"
                              title="This is the default Operatory against which appointments will happen from the front end. You can keep only 1 active Operatory."
                            >
                              <AiOutlineInfoCircle className="icon_default ml-1" />
                            </Tooltip>
                          </div>
                        </th>
                        <th className="text-center">
                          <div className="d-flex justify-content-center align-items-center">
                            In Use
                            {/* ✅ Full instruction text shown on hover */}
                            <Tooltip
                              placement="top"
                              title={IN_USE_TOOLTIP}
                              overlayStyle={{ maxWidth: 320 }}
                            >
                              <AiOutlineInfoCircle className="icon_default ml-1" />
                            </Tooltip>
                          </div>
                        </th>
                      </>
                    )}
                    {dataModel.title === "Provider" && (
                      <>
                        <th>Provider Id</th>
                        <th>Name</th>
                        <th className="text-center">
                          <div className="d-flex justify-content-center align-items-center">
                            Default
                            <Tooltip
                              placement="top"
                              title="This is the default Provider against which appointments will happen from the front end. You can keep only 1 active Provider."
                            >
                              <AiOutlineInfoCircle className="icon_default ml-1" />
                            </Tooltip>
                          </div>
                        </th>
                        <th className="text-center">
                          <div className="d-flex justify-content-center align-items-center">
                            In Use
                            {/* ✅ Full instruction text shown on hover */}
                            <Tooltip
                              placement="top"
                              title={IN_USE_TOOLTIP}
                              overlayStyle={{ maxWidth: 320 }}
                            >
                              <AiOutlineInfoCircle className="icon_default ml-1" />
                            </Tooltip>
                          </div>
                        </th>
                      </>
                    )}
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
                            {/* Default column */}
                            <td>
                              {yes.length === 0 ? (
                                <Checkbox
                                  defaultChecked={
                                    items.default === true ? true : false
                                  }
                                  onChange={(e) => onChange(e, items)}
                                />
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
                                />
                              )}
                            </td>
                            {/* In Use column */}
                            <td>
                              <Tooltip
                                // title={
                                //   items.active === true
                                //     ? "Active in Open Dental (IsHidden = false)"
                                //     : "Hidden in Open Dental (IsHidden = true) — uncheck IsHidden in Open Dental and re-sync to activate"
                                // }
                              >
                                <span className="in-use-checkbox">
                                  <Checkbox
                                    checked={items.active === true}
                                    disabled
                                  />
                                </span>
                              </Tooltip>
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
                            {/* Default column */}
                            <td>
                              {proTrue.length === 0 ? (
                                <Checkbox
                                  defaultChecked={
                                    item.default === true ? true : false
                                  }
                                  onChange={(e) => providersChange(e, item)}
                                />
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
                                />
                              )}
                            </td>
                            {/* In Use column */}
                            <td>
                              <Tooltip
                                title={
                                  item.active === true
                                    ? "Active in Open Dental (IsHidden = false)"
                                    : "Hidden in Open Dental (IsHidden = true) — uncheck IsHidden in Open Dental and re-sync to activate"
                                }
                              >
                                <span className="in-use-checkbox">
                                  <Checkbox
                                    checked={item.active === true}
                                    disabled
                                  />
                                </span>
                              </Tooltip>
                            </td>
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