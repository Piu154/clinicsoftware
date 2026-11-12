import React, { useState, useContext, useMemo } from "react";
import { Select, Button, Tag } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const useSelectAll = ({
  showSelectAll = true,
  options = [],
  value,
  onChange,
}) => {
  const handleSelectAll = () => {
    onChange?.(
      options.map((option) => option.value),
      options
    );
  };

  const handleUnselectAll = () => {
    onChange?.([], []);
  };

  const isAllSelected = useMemo(
    () => value.length === options.length,
    [value, options]
  );

  const enhancedOptions = useMemo(() => {
    if (!showSelectAll) return options;

    return [
      {
        label: isAllSelected ? (
          <div style={{ width: "100%" }}>
            <Button
              type="link"
              onClick={handleUnselectAll}
              style={{ width: "100%", textAlign: "left" }}
            >
              Unselect All
            </Button>
          </div>
        ) : (
          <div style={{ width: "100%" }}>
            <Button
              type="link"
              onClick={handleSelectAll}
              style={{ width: "100%", textAlign: "left" }}
            >
              Select All
            </Button>
          </div>
        ),
        options,
      },
    ];
  }, [
    handleSelectAll,
    handleUnselectAll,
    options,
    showSelectAll,
    value,
    isAllSelected,
  ]);

  return {
    options: enhancedOptions,
    value,
    onChange,
  };
};

const FilterEnterPrise = ({ clinics, enterPriseReportData, onFilter }) => {
  const { startDate, endDate } = useContext(Context);
  const [selectedItems, setSelectedItems] = useState([]);

  const clinicOptions = useMemo(
    () =>
      clinics?.map((clinic) => ({
        label: clinic?.clinicName,
        value: clinic?.id,
      })),
    [clinics]
  );

  const handleSelectChange = (value) => {
    setSelectedItems(value);
    handleButtonClick(value);
  };

  const handleButtonClick = (value) => {
    const filteredData = enterPriseReportData.filter((data) =>
      value.includes(data?.id)
    );
    onFilter(filteredData);
  };

  const { options, value, onChange } = useSelectAll({
    options: clinicOptions,
    value: selectedItems,
    onChange: handleSelectChange,
  });

  // const options = [{ value: 'gold' }, { value: 'lime' }, { value: 'green' }, { value: 'cyan' }];

  function tagRender(props) {
    const { label, value, closable, onClose } = props;

    const normalizedLabel = label.replace("–", "-");
    const splitLabel = normalizedLabel.split("-");
    const formattedLabel = splitLabel.length > 1 ? splitLabel[1].trim() : label;

    return (
      <Tag
        // color={value}
        closable={closable}
        onClose={onClose}
        style={{ marginRight: 3 }}
      >
        {formattedLabel}
      </Tag>
    );
  }

  return (
    <Select
      mode="multiple"
      allowClear
      style={{
        overflow: "auto",
        width: "125%",
        // margin: "0 auto",
        // marginLeft: "1.2rem",
      }}
      className="filter_popover"
      placeholder="Select Clinics"
      value={value}
      onChange={onChange}
      options={options}
      tagRender={tagRender}
      filterOption={(inputValue, option) => {
        // console.log('option', option);

        const labelText =
          typeof option?.label === "string"
            ? option.label
            : option?.label?.props?.children;

        const labelString =
          typeof labelText === "string"
            ? labelText
            : Array.isArray(labelText)
            ? labelText.join("")
            : "";
        // console.log('labelText', labelString);

        return (
          labelString.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
        );
      }}
    />
  );
};

export default FilterEnterPrise;
