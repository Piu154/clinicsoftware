import React, { useState, useEffect } from 'react';
import { Checkbox, Input } from 'antd';

const FilterCheckBox = ({
  options,
  onCheckboxChange,
  setSelectedItems,
  selectedItems,
  isServiceOpen,
  selectAll,
  setSelectAll,
  resetFlag,
  currentDate,
  onDateChange,
  view,
  open
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectAll) {
      const allIds = options?.map((item) => item.id);
      setSelectedItems(allIds);
     setSelectAll(true);
    }
  }, [selectAll]);

  

  const filteredOptions = options.filter((option) => {
    const searchQueryLower = searchQuery.toLowerCase();
    const optionName = option.name ? option.name.toLowerCase() : '';
    const codesString = option.codes ? option.codes.toLowerCase() : '';

    return (
      optionName.includes(searchQueryLower) ||
      codesString.includes(searchQueryLower)
    );
  });
  const handleCheckboxChange = (checkedValues) => {
    setSelectedItems(checkedValues);

    if (checkedValues.length === options.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }

    if (onCheckboxChange) {
      onCheckboxChange(checkedValues);
    }
  };

  const handleSelectAll = (e) => {
    
    const isChecked = e.target.checked;
    if (isChecked) {
      const allIds = options.map((item) => item.id);
      setSelectedItems(allIds);
      setSelectAll(true);
      if (onCheckboxChange) {
        onCheckboxChange(allIds);
      }
    } else {
      setSelectAll(false);
      setSelectedItems([]);
      // if (onCheckboxChange) {
      //   onCheckboxChange([]);
      // }
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div
      className='sch_checkbox_container'
      onClick={(e) => e.stopPropagation()}
      style={{
        overflowY: 'auto',
      }}
    >
      <Input
        placeholder='Search...'
        value={searchQuery}
        onChange={handleSearchChange}
        style={{ borderRadius: '10px' }}
      ></Input>
      <div style={{ marginLeft: '9px' }}>
        <Checkbox
          style={{ fontWeight: 'bold' }}
          checked={selectAll}
          onChange={handleSelectAll}
        >
          Select all
        </Checkbox>
      </div>
      <Checkbox.Group
        value={selectedItems}
        onChange={handleCheckboxChange}
        style={{ padding: '0 0 0 10px' }}
      >
        {filteredOptions?.length > 0
          ? filteredOptions?.map((item) => (
              <div key={item.id}>
                <Checkbox value={item.id}>{item.name || item.codes}</Checkbox>
              </div>
            ))
          : options?.map((item) => (
              <div key={item.id}>
                <Checkbox value={item.id}>{item.name || item.codes}</Checkbox>
              </div>
            ))}
      </Checkbox.Group>
    </div>
  );
};

export default FilterCheckBox