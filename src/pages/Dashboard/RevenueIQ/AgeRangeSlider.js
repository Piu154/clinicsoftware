import React from "react";
import Slider from "rc-slider";
import Tooltip from "rc-tooltip";
import "rc-slider/assets/index.css";
import "rc-tooltip/assets/bootstrap.css";

const handleRender = (node, { value, dragging }) => {
  return (
    <Tooltip
      prefixCls="rc-tooltip"
      overlay={value}
      visible={dragging}
      placement="top"
    >
      {node}
    </Tooltip>
  );
};

const AgeRangeSlider = ({ value = [low, high], onChange }) => {
  return (
    <div style={{ padding: "0 10px" }}>
      <Slider
        range
        min={0}
        max={100}
        value={value}
        onChange={onChange}
        handleRender={handleRender}
        allowCross={false}
        trackStyle={[{ backgroundColor: "#0d6efd", height: 6 }]}
        handleStyle={[
          { borderColor: "#0d6efd", height: 24, width: 24, marginTop: -10 },
          { borderColor: "#0d6efd", height: 24, width: 24, marginTop: -10 },
        ]}
        railStyle={{ backgroundColor: "#e9ecef", height: 6 }}
      />
      <div className="d-flex justify-content-between mt-1">
        <span>{value[0]}</span>
        <span>{value[1]}</span>
      </div>
    </div>
  );
};

export default AgeRangeSlider;
