import React, { useState, useEffect, useRef } from "react";
import { Checkbox } from "antd";
import { FaFilter } from "react-icons/fa";

const options = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
];

const RevenueLostStatusFilter = ({}) => {
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <div>
      <div className="popover_containerr">
        <div className="drop_trigger">
          <div className="drop_container_outline">
            <p className="filter-label">- Status -</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueLostStatusFilter;
