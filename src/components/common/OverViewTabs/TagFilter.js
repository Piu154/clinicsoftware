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
  // console.log("clinicId", clinicId);
  console.log("mergeTag", mergeTag);
  const tagOptions = useMemo(() => {
    if (!mergeTag || mergeTag.length === 0) return [];

    const patientClinicId = practiceIQTxPatientOverview?.clinicId;

    const assignedTagNames = assignedTags.map((tag) => tag?.toLowerCase?.());

    const filteredTags = mergeTag.filter(
      (tag) =>
        tag.isActive === true &&
        (tag.clinicId === 0 || tag.clinicId === patientClinicId)
    );

    return filteredTags.map((tag) => ({
      label: tag.tagName,
      value: tag.id,
      disabled: assignedTagNames.includes(tag.tagName.toLowerCase()),
    }));
  }, [mergeTag, assignedTags, practiceIQTxPatientOverview?.clinicId]);
  // console.log("tagOptions", tagOptions);

  const handleSelectChange = (selectedIds) => {
    const selectedTagNames = selectedIds.map((id) =>
      mergeTag.find((tag) => tag.id === id)?.tagName?.toLowerCase()
    );

    const lowerAssignedTags = assignedTags.map((tag) => tag?.toLowerCase?.());

    const duplicateTags = selectedTagNames.filter((name) =>
      lowerAssignedTags.includes(name)
    );

    if (duplicateTags.length > 0) {
      toast.error(`Tag already assigned!`, {
        position: "top-right",
      });
    } else {
      setSelectedTags(selectedIds);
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
