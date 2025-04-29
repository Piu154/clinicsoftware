import { Checkbox, Popover } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

const ScheduleCheckBos = ({ options, onCheckboxChange }) => {
  // console.log('options', options);
  // console.log('onCheckboxChange', onCheckboxChange);
  const scrollRef = useRef(null);
  const scrollPosition = useRef(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [open, setOpen] = useState(false);
  const { operatories } = useSelector((state) => state.operatoriesList);
  const { schedulars } = useSelector((state) => state.schedular);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollPosition.current;
    }
  });
  useEffect(() => {
    if (!open) {
      const initialSelectedIds = operatories
        .filter((item) => item.active === true)
        ?.map((item) => item.dentalOperatoryId);

      setSelectedItems(initialSelectedIds);
    }
  }, [open, operatories]);
  const handleSelectAllChange = (e) => {
    const allSelected = e.target.checked;
    const newSelectedItems = allSelected
      ? options?.map((item) => item.dentalOperatoryId)
      : [];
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
  const CheckboxRender = () => {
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
        <Checkbox.Group value={selectedItems} onChange={handleCheckboxChange}>
          {options?.map((item) => (
            <Checkbox
              key={item.dentalOperatoryId}
              value={item.dentalOperatoryId}
              style={{ display: "block", margin: "0", fontSize: "16px" }}
            >
              {item.operatoryName}
            </Checkbox>
          ))}
        </Checkbox.Group>
      </div>
    </div>;
  };
  const handleOpenChnage = (newopen) => {
    setOpen(newopen);
  };
  return (
    <div>
      <div
        style={{
          padding: "6px 15px",
          alignItems: "center",
          display: "flex",
          width: "200px",
          borderRadius: "20px",
          backgroundColor: "#fff",
          cursor: "pointer",
        }}
      ></div>
    </div>
  );
};

export default ScheduleCheckBos;
