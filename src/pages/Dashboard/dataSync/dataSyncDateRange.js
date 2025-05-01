import React, { useContext, useEffect } from "react";
import { DatePicker } from "antd";
import moment from "moment-timezone";
import { Button } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { GoSearch } from "react-icons/go";
import { toast } from "react-toastify";

const { RangePicker } = DatePicker;
const dateFormat = "MM-DD-YYYY";

const DataSyncDateRange = ({ onFilterChange, dateRange, setDateRange }) => {
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    defaultDate,
    setDefaultDate,
  } = useContext(Context);

  useEffect(() => {
    if (defaultDate.length > 0) {
      setStartDate(defaultDate[0].format("YYYY-MM-DD"));
      setEndDate(defaultDate[1].format("YYYY-MM-DD"));
    }
  }, [defaultDate, setStartDate, setEndDate]);

  const handleDateChange = (dates) => {
    if (!dates) {
      const today = moment().format("YYYY-MM-DD");
      setStartDate(today);
      setEndDate(today);

      return;
    }

    const [start, end] = dates;

    setStartDate(start.format("YYYY-MM-DD"));
    setEndDate(end.format("YYYY-MM-DD"));
    setDefaultDate([
      moment(start).tz("America/Menominee"),
      moment(end).tz("America/Menominee"),
    ]);
  };

  return (
    <div className="filter_dashboard d-flex align-items-center justify-content-between">
      <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
        <div className="m-2 filtered_date">
          <RangePicker
            onChange={handleDateChange}
            format={dateFormat}
            value={defaultDate}
            className="rounded"
            popupClassName="custom-range-picker"
            disabledDate={(current) => {
              // Disable today and future dates
              return current && current >= moment().startOf("day");
            }}
          />

          {/* <Button
            className="ml-2 filter_button"
            onClick={onFilterChange}
            style={{ borderRadius: "15px" }}
          >
            Search
          </Button> */}
          {/* <GoSearch
            className="ml-2 filter_icon d-none"
            onClick={onFilterChange}
            size={24}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default DataSyncDateRange;
