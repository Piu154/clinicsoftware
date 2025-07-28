import React, { useState, useEffect, useRef } from "react";
import { Checkbox } from "antd";
import { FaFilter } from "react-icons/fa";
import { CloseOutlined } from "@ant-design/icons";
import { FaChevronDown } from "react-icons/fa";
const options = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
];

const RevenueLostFilter = ({ selectedItems, onChange, open, setOpen }) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const dropdownRef = useRef(null);

  const isAllSelected = selectedItems.length === options.length;
  // const handleFilterClick = (e) => {
  //   e.stopPropagation();
  //   setOpen((prev) => !prev);
  //   setOpenDropdown(false);
  // };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    onChange(checked ? options.map((opt) => opt.value) : []);
  };
  const handleCheckboxChange = (checkedValues) => {
    onChange(checkedValues);
  };
  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  useEffect(() => {
    if (!open) {
      setOpenDropdown(false);
    }
  }, [open]);

  return (
    <div>
      <div className="popover_containerr" ref={dropdownRef}>
        <div className="filter-pill">
          <div
            className="pill-label"
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            Has Next Appt{" "}
            <FaChevronDown style={{ marginLeft: 6, fontSize: 10 }} />
          </div>
          <div
            className="pill-close"
            onClick={() => {
              setOpen(false); // closes the whole filter
              setOpenDropdown(false); // hides dropdown
            }}
          >
            <CloseOutlined />
          </div>
        </div>

        {openDropdown && (
          <div
            className="drop_container"
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: "red" }}
          >
            <div
              className="sch_checkbox_container"
              style={{
                marginTop: -13,
                fontWeight: "bold",
                marginLeft: 5,
              }}
            >
              <Checkbox checked={isAllSelected} onChange={handleSelectAll}>
                Select all
              </Checkbox>
              <Checkbox.Group
                options={options}
                value={selectedItems}
                onChange={handleCheckboxChange}
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RevenueLostFilter;
