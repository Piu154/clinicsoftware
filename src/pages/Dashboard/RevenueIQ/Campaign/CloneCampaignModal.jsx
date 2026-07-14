import React, { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, Button as RBButton } from "react-bootstrap";
import { AutoComplete } from "antd";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import moment from "moment";
import { fetchClinics } from "../../../../redux/clinicsSlice/ClinicsSlice";
import { UpdateCloneCmpaign } from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const CloneCampaignModal = ({ show, setShow, campaignData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const {
    setInputFields,
    setInputFieldsValue,
    setStartDate,
    setEndDate,
    setDefaultDate,
  } = useContext(Context);

  const { clinics } = useSelector((state) => state.clinics);
  const [clinicValue, setClinicValue] = useState("");
  const [clinicId, setClinicId] = useState(null);
  const [isCloning, setIsCloning] = useState(false);

  useEffect(() => {
    if (show) {
      dispatch(fetchClinics(true));
      setClinicValue("");
      setClinicId(null);
    }
  }, [show, dispatch]);

  const options =
    clinics?.map((item) => ({
      id: item.id,
      key: item.id,
      value: item.clinicName,
    })) ?? [];

  const handleSelect = (value, option) => {
    setClinicValue(value);
    setClinicId(option.id);
  };

  const handleSearch = (searchText) => {
    if (searchText === "") {
      setClinicValue("");
      setClinicId(null);
    }
  };

  const handleClose = () => {
    setShow(false);
    setClinicValue("");
    setClinicId(null);
  };

  const handleOk = () => {
    if (!clinicId) {
      toast.error("Please select a clinic", { position: "top-right" });
      return;
    }

    setIsCloning(true);
    dispatch(UpdateCloneCmpaign({ id: campaignData.id, clinicId }))
      .unwrap()
      .then((response) => {
        // response is the raw axios response; actual payload is response.data.data
        const cloned = response?.data?.data;

        if (!cloned?.id) {
          toast.error("Clone succeeded but response was empty", {
            position: "top-right",
          });
          setIsCloning(false);
          return;
        }

        toast.success("Campaign cloned successfully", {
          position: "top-right",
        });

        // Switch the app's selected clinic to the clone target BEFORE navigating,
        // otherwise CampaignEdit will fetch tags/services for the wrong clinic.
        setInputFields(cloned.clinicId);
        setInputFieldsValue(clinicValue);
        const today = moment(new Date())
          .tz("America/Menominee")
          .format("MM-DD-YYYY");
        setStartDate?.(today);
        setEndDate?.(today);
        setDefaultDate?.([
          moment(new Date()).tz("America/Menominee"),
          moment(new Date()).tz("America/Menominee"),
        ]);

        setIsCloning(false);
        handleClose();

        // CampaignEdit reads location.state directly as the campaign id
        // (see FollowUpView: state: params.data.id) — match that pattern
        // so it re-fetches fresh via fetchFollowUpServices/fetchFollowUpCampData.
        navigate("/dashboard/campaigns/Campaign-Edit", {
          state: cloned.id,
        });
      })
      .catch(() => {
        setIsCloning(false);
        toast.error("Something went wrong while cloning", {
          position: "top-right",
        });
      });
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: "1.1rem" }}>Clone Campaign</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <label className="mb-1" style={{ fontSize: "0.85rem" }}>
          Select Clinic
        </label>
        <AutoComplete
          ref={inputRef}
          style={{ width: "100%" }}
          options={options}
          allowClear={true}
          onSelect={handleSelect}
          onSearch={handleSearch}
          onChange={setClinicValue}
          placeholder="Search Clinic"
          value={clinicValue}
          filterOption={(inputValue, option) =>
            option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
          }
        />
      </Modal.Body>
      <Modal.Footer>
        <RBButton
          variant="secondary"
          onClick={handleClose}
          disabled={isCloning}
        >
          Cancel
        </RBButton>
        <RBButton variant="primary" onClick={handleOk} disabled={isCloning}>
          {isCloning ? "Cloning..." : "OK"}
        </RBButton>
      </Modal.Footer>
    </Modal>
  );
};

export default CloneCampaignModal;
