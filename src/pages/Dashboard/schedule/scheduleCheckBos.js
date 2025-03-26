// import { Checkbox, Popover } from "antd";
// import React, { useState } from "react";
// import { FaCaretDown } from "react-icons/fa";

// const ScheduleCheckBox = ({ options, onCheckboxChange }) => {
//   console.log("options", options);
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);

//   const handleCheckboxChange = (checkedValues) => {
//     setSelectedItems(checkedValues);
//     setSelectAll(checkedValues.length === options.length);
//     // onCheckboxChange(checkedValues);
//   };

//   const handleSelectAll = (e) => {
//     if (e.target.checked) {
//       const allIds = options?.map((item) => item.id);
//       setSelectedItems(allIds);
//       // onCheckboxChange(allIds);
//     } else {
//       setSelectedItems([]);
//       // onCheckboxChange([]);
//     }
//     setSelectAll(e.target.checked);
//   };

//   const content = (
//     <div
//       style={{ maxHeight: "500px", padding: "10px" }}
//       onClick={(e) => e.stopPropagation()}
//     >
//       <Checkbox checked={selectAll} onChange={handleSelectAll}>
//         Select All
//       </Checkbox>
//       <Checkbox.Group value={selectedItems} onChange={handleCheckboxChange}>
//         {options?.map((item) => (
//           <Checkbox key={item.id} value={item.id}>
//             {item.name}
//           </Checkbox>
//         ))}
//       </Checkbox.Group>
//     </div>
//   );

//   return (
//     <Popover content={content} trigger="click">
//       <div
//         className=" popover_container"
//         style={{
//           padding: "3px 15px",
//           alignItems: "center",
//           width: "250px",
//           borderRadius: "20px",
//           backgroundColor: "#fff",
//           cursor: "pointer",
//         }}
//       >
//         <p className="popover_container_title" style={{ marginLeft: "-14px" }}>
//           Chairs:
//         </p>
//       </div>
//       <div
//         style={{
//           width: "230px",
//           border: "1px solid ",
//           borderRadius: "50px",

//           textAlign: "center",
//           cursor: "pointer",
//         }}
//       >
//         <p style={{ margin: "4px 0px" }}>
//           -Chairs-
//           <span>
//             <FaCaretDown />
//           </span>
//         </p>
//       </div>
//     </Popover>
//   );
// };

// export default ScheduleCheckBox;
import React from 'react';
import OpratriesCheckBox from './opratriesCheckBos';

const ScheduleCheckBox = ({ options, onCheckboxChange }) => {
  return (
    <div>
      <OpratriesCheckBox
        options={options}
        onCheckboxChange={onCheckboxChange}
      />
    </div>
  );
};

export default ScheduleCheckBox;
