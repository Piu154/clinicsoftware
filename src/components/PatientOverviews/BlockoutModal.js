import React, { useEffect, useState, useContext } from "react";
import moment from "moment-timezone";
import { Modal, Button } from "antd";
import { useDispatch } from "react-redux";
import {
  blockappmnt,
  fetchSchedular,
} from "../../redux/schedularSlice/schedularSlice";
import { Context } from "../common/AppCentralisedDataStore";

const BlockoutModal = ({
  alternateModal,
  setAlternateModalVisible,
  schedulars,
  refreshScheduler,
  patientOverViewData,

}) => {
  const { inputFields } = useContext(Context);
  const dispatch = useDispatch();
  // console.log("patientOverViewData", patientOverViewData);
  const [currentDate, setCurrentDate] = useState(() =>
    location?.state
      ? moment(location.state).tz("America/Menominee").format("YYYY-MM-DD")
      : moment().tz("America/Menominee").format("YYYY-MM-DD HH:mm:ss")
  );

  const handleYes = async () => {
    try {
      const res = await dispatch(
        blockappmnt({
          clinicId: inputFields,
          patientId: patientOverViewData,
        })
      ).unwrap()
      .then((res) => {
        // console.log("111111111111");
        if (res?.data?.status?.isSuccess ) {
          dispatch(
            fetchSchedular({
              inputFields,
              currentDate: moment(currentDate).format("YYYY-MM-DD"),
            })
          );
        }
      })
      .catch((er) => console.log("er", er));
    } catch (error) {
      console.error("Error while submitting block day:", error);
    }
    setAlternateModalVisible(false);
  };
  const handleNo = () => {
    setAlternateModalVisible(false);
  };

  return (
    <Modal
      open={alternateModal}
      footer={null}
      closable={false}
      centered
      maskClosable={true} // closes on outside click
      onCancel={handleNo} // ESC or outside click
      width={300}
    >
      <div style={{ textAlign: "center" }}>
        <p style={{ marginBottom: 20, color: "#333", fontSize: "14px" }}>
          Are you sure you want to block this off?
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <Button
            onClick={handleNo}
            style={{
              borderRadius: "20px",
              padding: "0 20px",
              height: "35px",
              width: "4rem",
              border: "1px solid #ddd",
              background: "#f5f5f5",
              color: "#333",
              marginBottom: "16px",
            }}
          >
            No
          </Button>
          <Button
            type="primary"
            danger
            onClick={handleYes}
            style={{
              borderRadius: "20px",
              padding: "0 20px",
              height: "35px",
              width: "4rem",
              marginBottom: "16px",
            }}
          >
            Yes
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BlockoutModal;
