import moment from "moment-timezone";
import React, { useEffect, useState } from "react";
import { BiChevronRight } from "react-icons/bi";
import { FiClock, FiHome } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";


const TZ = "America/Menominee";

const getNow = () => {
  const now = moment().tz(TZ);
  return { date: now.format("MM-DD-YYYY"), clock: now.format("h:mm:ss A") };
};

const TimeDisplay = () => {
  const [time, setTime] = useState(getNow);

  useEffect(() => {
    const id = setInterval(() => setTime(getNow()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bc-time">
      <FiClock className="bc-time__icon" />
      <span className="bc-time__date">{time.date}</span>
      <span className="bc-time__divider" />
      <span className="bc-time__clock">{time.clock}</span>
    </div>
  );
};

const label = (segment) => segment.replace(/[-_]/g, " ");

const SwitchLink = () => {
  const location = useLocation();
  const [urlSegments, setUrlSegments] = useState([]);

  useEffect(() => {
    setUrlSegments(location.pathname.split("/").filter((s) => s));
  }, [location]);

  const getBreadcrumbLink = (segment, index) => {
    if (segment.toLowerCase() === "dashboard") {
      return "/dashboard/PracticeIQ";
    }
    return `/${urlSegments.slice(0, index + 1).join("/")}`;
  };

  return (
    <div className="bc-bar">
      <nav aria-label="breadcrumb">
        <ol className="bc-list">
          {urlSegments.map((segment, index) => {
            const isLast = index === urlSegments.length - 1;
            const isHome = segment.toLowerCase() === "dashboard";
            return (
              <li className="bc-item" key={index}>
                {index !== 0 && <BiChevronRight className="bc-sep" />}
                {isLast ? (
                  <span className="bc-current" aria-current="page">
                    {label(segment)}
                  </span>
                ) : (
                  <Link
                    to={getBreadcrumbLink(segment, index)}
                    className="bc-link"
                  >
                    {isHome && <FiHome size={14} />}
                    {label(segment)}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <TimeDisplay />
    </div>
  );
};

export default SwitchLink;