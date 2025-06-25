import React, { useEffect, useMemo } from "react";
import { Form, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";

const BrokenApptTag = ({
  selectedTags,
  setSelectedTags,
  clinicId,
  mergeTag,
  setForApiTags,
  customStyle = {},
}) => {
  const dispatch = useDispatch();
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );

  const assignedTags = practiceIQTxPatientOverview?.tags || [];

  const [form] = Form.useForm();
  // console.log("selectedTags", selectedTags);
  useEffect(() => {
    form.setFieldsValue({ tags: selectedTags });
  }, [selectedTags, form]);

  const tagOptions = useMemo(() => {
    return (
      mergeTag
        ?.filter((tag) => tag.isActive === true)
        .map((tag) => ({
          label: tag.tagName,
          value: tag.tagName,
          disabled: assignedTags.includes(tag.tagName),
        })) || []
    );
  }, [mergeTag, assignedTags]);

  const handleSelectChange = (value) => {
    setSelectedTags(value); // string value
  };

  return (
    <Form form={form}>
      <Form.Item name="tags">
        <Select
          mode="combobox"
          allowClear
          showSearch
          className="filter_popover_tag mr-1"
          style={{
            width: "152px",
            marginRight: "4px",
            marginTop: "22px",
            ...customStyle,
          }}
          placeholder="Enter or select tag"
          value={selectedTags || undefined}
          onChange={handleSelectChange}
          options={tagOptions}
          dropdownStyle={{ maxHeight: "400px" }}
          filterOption={(input, option) =>
            option?.label?.toLowerCase().includes(input.toLowerCase())
          }
        />
      </Form.Item>
    </Form>
  );
};

export default BrokenApptTag;
