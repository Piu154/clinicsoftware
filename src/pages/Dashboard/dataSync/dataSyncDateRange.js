import { addMonths, format, getDaysInMonth } from "date-fns";
import React, { useEffect, useState } from "react";
import {
  MdOutlineArrowBackIosNew,
  MdOutlineArrowForwardIos,
} from "react-icons/md";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useLocation } from "react-router";
import moment from "moment";

// Helpers
export function getDayName(dateStr, locale) {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale, { weekday: "short" });
}

export const getSlashDate = (d) => {
  if (!(d instanceof Date) || isNaN(d.getTime())) {
    d = new Date();
  }
  const allDaysInMonth = getDaysInMonth(d);
  const activeDate = format(d, "yyyy MMM");
  const dateArr = activeDate.split(" ");
  const activeYear = dateArr[0];
  const activeMonth = dateArr[1]?.toLowerCase();

  return {
    allDaysInMonth,
    activeDate,
    dateArr,
    activeYear,
    activeMonth,
  };
};

export const activeMonths = (selDate) => {
  const nextMonth = addMonths(selDate, 1);
  const currentDateInfo = getSlashDate(selDate);
  const nextDateInfo = getSlashDate(nextMonth);

  const currentMonthArray = [...Array(currentDateInfo.allDaysInMonth)]?.map(
    (_, index) => ({
      day: index + 1,
      month: currentDateInfo.activeMonth,
      year: currentDateInfo.activeYear,
    })
  );

  const nextMonthArray = [...Array(nextDateInfo.allDaysInMonth)]?.map(
    (_, index) => ({
      day: index + 1,
      month: nextDateInfo.activeMonth,
      year: nextDateInfo.activeYear,
    })
  );

  return [...currentMonthArray, ...nextMonthArray];
};
const DateSyncRange = (props) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDateChange, setSelectedDateChange] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [dateTable, setDateTable] = useState(false);
  const [showCalander, setShowCalander] = useState(false); // Toggle calendar visibility

  const location = useLocation();

  useEffect(() => {
    setDate();
  }, []);

  useEffect(() => {
    if (props.dateBySelect) {
      setDate(props.dateBySelect);
    }
  }, [props.dateBySelect]);

  useEffect(() => {
    if (location.state?.date) {
      const parsedDate = new Date(location.state.date);
      if (!isNaN(parsedDate.getTime())) {
        setSelectedDate(parsedDate.toString());
      }
    }
  }, [location]);

  useEffect(() => {
    props.setSelectAll?.(true);
  }, [selectedDate]);

  const setDate = (newDate) => {
    setSelectedDateChange(newDate);
    const date = newDate || new Date();
    const formattedDate = moment(date).format("YYYY-MM-DD");

    props.selectedDate?.(formattedDate);

    if (props.fetchData) {
      props.fetchData(formattedDate);
    }

    setSelectedDate(formattedDate.toString());
  };

  const getPreviousDate = () => {
    const currentDayInMilli = new Date(selectedDate).getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const previousDayInMilli = currentDayInMilli - oneDay;
    const previousDate = new Date(previousDayInMilli);
    setDate(previousDate);
  };

  const getNextDate = () => {
    const currentDayInMilli = new Date(selectedDate).getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const nextDayInMilli = currentDayInMilli + oneDay;
    const nextDate = new Date(nextDayInMilli);
    setDate(nextDate);
  };

  const handleDateSelectAndDownload = async (date) => {
    setIsDownloading(true);
    setShowCalander(false); // Close calendar once a date is selected
    setDate(date); // Triggers props.selectedDate + props.fetchData

    try {
      await props.downloadLogs?.(date); // Expecting passed function from parent
    } catch (error) {
      console.error("Log download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  // Toggle calendar visibility
  const toggleCalendar = () => {
    setShowCalander(!showCalander);
  };

  return (
    <div className="date_scroll_container d-flex align-items-center pb-2">
      <div onClick={getPreviousDate}>
        <MdOutlineArrowBackIosNew className="ne_arrow" />
      </div>

      <button
        onClick={toggleCalendar} // Toggle calendar on button click
        className="date_scroll_btn mx-3"
        disabled={isDownloading}
      >
        <span className="date_scroll_btn_visible d-flex justify-content-center align-items-center">
          {isDownloading
            ? "Downloading..."
            : `${selectedDate?.substring(0, 3)} ${selectedDate?.substring(
                3,
                15
              )}`}
        </span>
        <span className="date_scroll_btn_invisible d-flex justify-content-center align-items-center">
          Go to Today
        </span>
      </button>

      <div onClick={getNextDate}>
        <MdOutlineArrowForwardIos className="arr_right" />
      </div>

      {/* Show calendar inline when clicked */}
      {showCalander && (
        <div className="date_scroll_calendar">
          <Calendar
            onChange={handleDateSelectAndDownload}
            value={selectedDateChange}
            tileDisabled={() => isDownloading}
          />
        </div>
      )}
    </div>
  );
};

export default DateSyncRange;
