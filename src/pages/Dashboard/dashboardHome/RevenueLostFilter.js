import React, { useState, useEffect, useRef } from "react";
import { Checkbox } from "antd";
import { FaFilter } from "react-icons/fa";

const options = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
];

const RevenueLostFilter = ({ selectedItems, onChange, open, setOpen }) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const dropdownRef = useRef(null);

  // const handleFilterClick = (e) => {
  //   e.stopPropagation();
  //   setOpen((prev) => !prev);
  //   setOpenDropdown(false);
  // };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    onChange(checked ? ["yes", "no"] : []);
  };

  const handleCheckboxChange = (checkedValues) => {
    setSelectAll(checkedValues.length === 2);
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

  return (
    <div>
      <div className="popover_containerr" ref={dropdownRef}>
        <div
          className="drop_trigger"
          onClick={() => setOpenDropdown((prev) => !prev)}
        >
          <div className="drop_container_outline">
            <p className="filter-label">- Has Next Appt -</p>
          </div>
        </div>

        {openDropdown && (
          <div
            className="drop_container"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "red",
            }}
          >
            <div
              className="sch_checkbox_container"
              style={{
                marginTop: -13,
                fontWeight: "bold",
                marginLeft: -19,
              }}
            >
              <Checkbox checked={selectAll} onChange={handleSelectAll}>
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
