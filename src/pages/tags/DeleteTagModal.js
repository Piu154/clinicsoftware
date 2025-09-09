import React, { useEffect, useState, useContext } from "react";
import moment from "moment-timezone";
import { Modal, Button, Select } from "antd";
import { useDispatch } from "react-redux";

import { toast } from "react-toastify";
import { Context } from "../../components/common/AppCentralisedDataStore";
import { fetchAddTag } from "../../redux/tagSlice/AddTagSlice";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const DeleteTag = ({ alternateModal, setAlternateModalVisible, tags }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleYes = async () => {
    if (!tags?.id) {
      toast.error("No tag selected to delete");
      return;
    }
    setLoading(true);
    try {
      const response = await axiosInstance.delete(
        `api/clinic/Deletetag/${tags.id}`
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag deleted successfully", { position: "top-right" });
        dispatch(fetchAddTag({ clinicId: 0, Inactive: true }));
        setAlternateModalVisible(false); // close modal
      } else {
        toast.error("Failed to delete tag", { position: "top-right" });
      }
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  const handleNo = () => setAlternateModalVisible(false);

  return (
    <Modal
      open={alternateModal}
      footer={null}
      closable={false}
      centered
      maskClosable
      onCancel={handleNo}
      width={450}
    >
      <div>
        <p style={{ marginBottom: 25, color: "#333", fontSize: "16px" }}>
          Are you sure, you want to delete the tag, this tag will be removed
          from all patients and this can't be undone?
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            padding: "5px",
            marginRight: "19px",
          }}
        >
          <Button
            onClick={handleNo}
            style={{ borderRadius: "20px", width: "4rem" }}
          >
            No
          </Button>
          <Button
            type="primary"
            danger
            loading={loading} // spinner while deleting
            onClick={handleYes}
            style={{ borderRadius: "20px", width: "4rem" }}
          >
            Yes
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteTag;
