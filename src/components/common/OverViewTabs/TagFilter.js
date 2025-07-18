import React, { useContext, useEffect, useMemo } from "react";
import { Form, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import { Context } from "../AppCentralisedDataStore";
import { fetchPracticePatientOverview } from "../../../redux/PracticeIQSlice/PracticeIQSlice";

const TagFilter = ({
  selectedTags,
  setSelectedTags,
  clinicId,
  mergeTag,
  setForApiTags,
}) => {
  const dispatch = useDispatch();
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  const [form] = Form.useForm();

  // console.log("mergeTag", mergeTag);
  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview); //gh
  // console.log("mergeTag", mergeTag);
  const assignedTags = practiceIQTxPatientOverview?.tags || [];
  const handleClear = () => {
    form.resetFields(["tags"]); // 'tags' is the name of the Form.Item
  };
  const tagOptions = useMemo(() => {
    handleClear();
    return (
      mergeTag
        ?.filter((tag) => tag.isActive === true)
        .map((tag) => ({
          label: tag.tagName,
          value: tag.tagName,
          disabled: assignedTags.includes(tag.tagName),
        })) || []
    );
  }, [mergeTag, assignedTags]); // make sure assignedTags is in dependencies

  // console.log("tagOptions", tagOptions);

  const handleSelectChange = (value, data, xxx) => {
    // console.log("first", first);
    setSelectedTags(value);
  };

  return (
    <Form form={form} className="filter_popover_tag_form">
      <Form.Item name="tags">
        <Select
          mode="tags"
          allowClear
          className="filter_popover_tag mr-1"
          style={{ width: "152px", marginRight: "4px ", marginTop: "22px" }}
          placeholder="Enter or select tags"
          defaultValue={[]}
          onChange={handleSelectChange}
          options={tagOptions}
          dropdownStyle={{ maxHeight: "400px" }}
        />
      </Form.Item>
    </Form>
  );
};

export default TagFilter;
