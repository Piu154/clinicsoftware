import React, { useContext, useEffect, useMemo } from "react";
import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import { Context } from "../AppCentralisedDataStore";
import { fetchPracticePatientOverview } from "../../../redux/PracticeIQSlice/PracticeIQSlice";

const TagFilter = ({ selectedTags, setSelectedTags, clinicId, mergeTag }) => {
  const dispatch = useDispatch();
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview);

  const assignedTags = practiceIQTxPatientOverview?.tags || [];
  // console.log("mergeTag", mergeTag);

  const tagOptions = useMemo(
    () =>
      mergeTag?.map((tag) => ({
        label: tag.tagName,
        value: tag.tagName,
        disabled: assignedTags.includes(tag.tagName),
      })) || [],
    [mergeTag, assignedTags]
  );
  // console.log("tagOptions", tagOptions);
  const handleSelectChange = (value) => {
    // console.log("Selected Tags (Value):", value);

    const lowerAssignedTags = assignedTags.map((tag) => tag.toLowerCase());
    const lowerSelectedValues = value.map((tag) => tag.toLowerCase());
    const duplicateTags = lowerSelectedValues.filter((tag) =>
      lowerAssignedTags.includes(tag)
    );

    if (duplicateTags.length > 0) {
      toast.error(`Tag already assigned!`, {
        position: "top-right",
      });
    } else {
      setSelectedTags(value);
    }
  };

  useEffect(() => {}, []);

  return (
    <Select
      mode="tags"
      allowClear
      className="filter_popover_tag mr-1"
      style={{ width: "152px", marginRight: "4px " }}
      placeholder="Enter or select tags"
      value={selectedTags}
      defaultValue={[]}
      onChange={handleSelectChange}
      options={tagOptions}
      dropdownStyle={{ maxHeight: "200px" }}
    />
  );
};

export default TagFilter;
