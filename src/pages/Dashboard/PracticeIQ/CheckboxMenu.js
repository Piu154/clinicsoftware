import React, { useState, useEffect, useContext, useRef } from "react";
import { Checkbox, Popover, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getDoctorDetails } from "../../../redux/DoctorDetailsSlice/DoctorDetailsSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { FaRegUser, FaChevronDown } from "react-icons/fa";
import { fetchGross } from "../../../redux/DoctorSlice/doctorSlice";
import {
  fetchcollections,
  fetchUnallocatedColection,
} from "../../../redux/CollectionSlice/CollectionSlice";
import { fetchDashboardProvider } from "../../../redux/DashboardProvider/DashboardProviderSlice";
import { useLocation } from "react-router-dom";

const CheckboxMenu = ({ options, onCheckboxChange, selectedProvider }) => {
  const scrollRef = useRef(null);
  const confirmedSelectedItems = useRef([]);
  const hasInitializedRef = useRef({});
  const scrollPosition = useRef(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const { inputFields, startDate, endDate } = useContext(Context);
  const dispatch = useDispatch();
  const location = useLocation();
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollPosition.current;
      // Preserve the scroll position
    }
  });
  // Access dshboardProvider from Redux store
  const dshboardProvider = useSelector((state) => state.dashboardProvider);
  // console.log("dshboardProvider", dshboardProvider);
  useEffect(() => {
    if (
      dshboardProvider?.status === "Success" &&
      confirmedSelectedItems.current.length === 0
    ) {
      const initialSelectedIds =
        dshboardProvider?.dshboardProvider?.map((item) => item.id) || [];

      setSelectedItems(initialSelectedIds);
      setSelectAll(true);
      confirmedSelectedItems.current = [...initialSelectedIds];
    }
  }, [dshboardProvider]);

  // useEffect(() => {
  //   if (inputFields) {
  //     dispatch(fetchDashboardProvider(inputFields));
  //   }
  // }, [dispatch, inputFields]);

  const handlebutton = () => {
    const values = {
      clinicid: inputFields,
      ProvIds: selectedItems,
    };

    dispatch(getDoctorDetails(values))
      .unwrap()
      .then((res) => {
        if (res?.data?.status?.isSuccess) {
          dispatch(fetchDashboardProvider(inputFields));
          dispatch(fetchGross({ inputFields, startDate, endDate }));
          dispatch(fetchcollections({ inputFields, startDate, endDate }));
          dispatch(
            fetchUnallocatedColection({ inputFields, startDate, endDate })
          );
        }
      });

    // Store confirmed state (used only during same session)
    confirmedSelectedItems.current = [...selectedItems];

    setOpen(false);
  };
  useEffect(() => {
    const currentPath = location.pathname;

    // Prevent re-running for the same path
    if (hasInitializedRef.current[currentPath]) return;

    if (options?.length > 0) {
      hasInitializedRef.current[currentPath] = true; // Mark as run

      const allProviderIds = options.map((item) => item.id);

      setSelectedItems(allProviderIds);
      setSelectAll(true);
      confirmedSelectedItems.current = [...allProviderIds];

      const values = {
        clinicid: inputFields,
        ProvIds: allProviderIds,
      };

      dispatch(getDoctorDetails(values))
        .unwrap()
        .then((res) => {
          if (res?.data?.status?.isSuccess) {
            dispatch(fetchDashboardProvider(inputFields));
            dispatch(fetchGross({ inputFields, startDate, endDate }));
            dispatch(fetchcollections({ inputFields, startDate, endDate }));
            dispatch(
              fetchUnallocatedColection({ inputFields, startDate, endDate })
            );
          }
        });
    }
  }, [location.pathname, options]);

  const handelClose = () => {
    setOpen(false);
  };

  // useEffect(() => {
  //   if (!open) {
  //     const initialSelectedIds =
  //       dshboardProvider?.dshboardProvider?.map((item) => item.id) || [];
  //     setSelectedItems(initialSelectedIds);
  //     setSelectAll(true); // Sync select all checkbox
  //   }
  // }, [open]);

  const handleSelectAllChange = (e) => {
    const allSelected = e.target.checked;
    const newSelectedItems = allSelected ? options?.map((item) => item.id) : [];
    setSelectAll(allSelected);
    setSelectedItems(newSelectedItems);
    onCheckboxChange(newSelectedItems);
  };

  const handleCheckboxChange = (checkedValues) => {
    if (scrollRef.current) {
      scrollPosition.current = scrollRef.current.scrollTop;
    }
    setSelectedItems(checkedValues);
    setSelectAll(checkedValues.length === options.length);

    onCheckboxChange(checkedValues);
  };

  const CheckboxRender = () => (
    <div
      style={{
        height: "255px",
        overflow: "hidden",
      }}
    >
      <div
        ref={scrollRef}
        className="hideBar"
        style={{
          // display: open ? 'block' : 'none',
          height: "220px",
          overflow: "hidden",
          overflowY: "scroll",
        }}
      >
        <Checkbox
          ref={scrollRef}
          onChange={handleSelectAllChange}
          checked={selectAll}
          style={{ display: "block", marginBottom: "10px" }}
        >
          Select All
        </Checkbox>
        <div>
          <Checkbox.Group value={selectedItems} onChange={handleCheckboxChange}>
            {options?.map((item) => (
              <Checkbox
                key={item.id}
                value={item.id}
                style={{ display: "block", margin: "0", fontSize: "16px" }}
              >
                {item.name}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "6px",
          marginLeft: "10rem",
        }}
      >
        <Button shape="round" type="primary" onClick={handelClose}>
          Close
        </Button>
        <Button shape="round" type="primary" onClick={() => handlebutton()}>
          OK
        </Button>
      </div>
    </div>
  );
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen); // No reset
  };

  const firstSelectedItemName =
    selectedItems.length > 0
      ? options.find((option) => option.id === selectedItems[0])?.name
      : "Doctor's name";

  const checkValue = () => {};
  return (
    <div
      onClick={() => checkValue()}
      style={{
        padding: "6px 15px",
        alignItems: "center",
        display: "flex",
        width: "290px",
        borderRadius: "20px",
        backgroundColor: "#fff",
        cursor: "pointer",
      }}
    >
      <Popover
        // visible={open}
        visible={open}
        onVisibleChange={handleOpenChange}
        content={<CheckboxRender />}
        trigger="click"
        placement="bottomLeft"
      >
        <div
          style={{
            alignItems: "center",
            display: "flex",
            width: "100%",
            justifyContent: "space-around",
          }}
        >
          <FaRegUser />

          <div
            style={{
              marginLeft: "4px",
              position: "relative",
              width: "80%",
              overflow: "hidden",
              display: "inline-block",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              textAlign: "start",
            }}
          >
            {firstSelectedItemName}
          </div>
          <FaChevronDown />
        </div>
      </Popover>
    </div>
  );
};

export default CheckboxMenu;
