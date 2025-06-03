// // components/AgeRangeSlider.js
// import React from "react";
// import Slider from "rc-slider";
// import Tooltip from "rc-tooltip";
// import "rc-slider/assets/index.css";
// import "rc-tooltip/assets/bootstrap.css";

// const { Handle, Range } = Slider;

// const handleWithTooltip = (props) => {
//   const { value, dragging, index, ...restProps } = props;
//   return (
//     <Tooltip
//       prefixCls="rc-tooltip"
//       overlay={value}
//       visible={dragging}
//       placement="top"
//       key={index}
//     >
//       <Handle value={value} {...restProps} />
//     </Tooltip>
//   );
// };

// const AgeRangeSlider = ({ value = [0, 100], onChange }) => {
//   return (
//     <div style={{ padding: "0 10px" }}>
//       <Range
//         min={0}
//         max={100}
//         value={value}
//         onChange={onChange}
//         handle={handleWithTooltip}
//         allowCross={false}
//         trackStyle={[{ backgroundColor: "#0d6efd", height: 6 }]}
//         handleStyle={[
//           { borderColor: "#0d6efd", height: 24, width: 24, marginTop: -10 },
//           { borderColor: "#0d6efd", height: 24, width: 24, marginTop: -10 },
//         ]}
//         railStyle={{ backgroundColor: "#e9ecef", height: 6 }}
//       />
//       <div className="d-flex justify-content-between mt-1">
//         <span>{value[0]}</span>
//         <span>{value[1]}</span>
//       </div>
//     </div>
//   );
// };

// export default AgeRangeSlider;
