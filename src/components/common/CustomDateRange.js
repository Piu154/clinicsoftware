import React, { useState } from 'react';
import { Button } from 'react-bootstrap';

const CustomDateRangePicker = ({ onDateRangeChange }) => {
   const [startDate, setStartDate] = useState('');
   const [endDate, setEndDate] = useState('');

   const formatDate = (date) => {
      const [year, month, day] = date.split('-');
      return `${month}-${day}-${year}`;
   };

   const handleStartDateChange = (event) => {
      setStartDate(event.target.value);
   };

   const handleEndDateChange = (event) => {
      setEndDate(event.target.value);
   };

   const handleApply = () => {
      const formattedStartDate = formatDate(startDate);
      const formattedEndDate = formatDate(endDate);
      onDateRangeChange([formattedStartDate, formattedEndDate]);
   };

   return (
      <div className="d-flex justify-content-between align-items-center custom-date-range-picker">
         <div> 
            <input
               type="date"
               style={{width: "120px", borderRadius: "4px", margin: "0.375rem"}}
               value={startDate}
               onChange={handleStartDateChange}
               
            />
         </div>
         <span className="date-range-separator">-</span>
         <div>
            <input
               type="date"
               style={{width: "120px", borderRadius: "4px", margin: "0.375rem"}}
               value={endDate}
               onChange={handleEndDateChange}
            />
         </div>
         <Button onClick={handleApply}>Apply</Button>
      </div>
   );
};

export default CustomDateRangePicker;
