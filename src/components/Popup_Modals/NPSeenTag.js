import React, { useEffect, useMemo } from "react";
import { Form, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";

const NPSeenTag = ({
  selectedTags,
  setSelectedTags,
  clinicId,
  mergeTag,
  setForApiTags,
  customStyle = {},
  gridRef,
  setRowData, // Add this prop to update row data from parent
  setIsReordering,
  NPSeenList,
}) => {
  const dispatch = useDispatch();
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview);
  // console.log("NPSeenList", NPSeenList);
  const assignedTags = practiceIQTxPatientOverview?.tags || [];
  // console.log("assignedTags", assignedTags);

  const [form] = Form.useForm();
  // console.log("mergeTag", mergeTag);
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
          // disabled: assignedTags.includes(tag.tagName),
        })) || []
    );
  }, [mergeTag, assignedTags]);
  const reorderGridWithSelectedOnTop = (api, setRowData) => {
    if (setIsReordering) setIsReordering(true);

    const selectedRowData = [];
    const unselectedRowData = [];

    api.forEachNode((node) => {
      if (node.isSelected()) {
        selectedRowData.push(node.data);
      } else {
        unselectedRowData.push(node.data);
      }
    });

    if (selectedRowData.length > 0) {
      const reorderedData = [...selectedRowData, ...unselectedRowData];

      const selectedIds = new Set(selectedRowData.map((row) => row.id));

      setRowData(reorderedData);

      setTimeout(() => {
        api.paginationGoToPage(0);

        setTimeout(() => {
          api.forEachNode((node) => {
            if (selectedIds.has(node.data.id)) {
              node.setSelected(true);
            }
          });

          api.ensureIndexVisible(0, "top");

          api.refreshCells({ force: true });

          if (setIsReordering) setIsReordering(false);
        }, 50);
      }, 100);
    } else {
      console.log("No selected rows found");

      if (setIsReordering) setIsReordering(false);
    }
  };
  const handleSelectChange = (value) => {
    console.log("value", value);
    setSelectedTags(value);

    // Normalize to array
    const valuesArray = Array.isArray(value) ? value : value ? [value] : [];

    if (valuesArray.length > 0 && gridRef?.current?.api) {
      const api = gridRef.current.api;
      const selectedNodes = api.getSelectedNodes();

      if (selectedNodes.length > 0) {
        setTimeout(() => {
          reorderGridWithSelectedOnTop(api, setRowData);
        }, 100);
      } else {
        api.paginationGoToPage(0);
        setTimeout(() => {
          api.ensureIndexVisible(0, "top");
        }, 0);
      }
    }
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

export default NPSeenTag;
