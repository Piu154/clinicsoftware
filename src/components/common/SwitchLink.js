import moment from "moment";
import React, { useEffect, useState } from "react";
import { BiChevronRight } from "react-icons/bi";
import { Link, useLocation } from "react-router-dom";

const TimeDisplay = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const myInterval = setInterval(() => {
      setTime(
        moment(new Date())
          .tz("America/Menominee")
          .format("MM-DD-YYYY h:mm:ss A"),
      );
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  }, []);
  return (
    <span className="text-secondary url_show mb-0 d-none d-md-inline">
      TIME : {time}
    </span>
  );
};

const SwitchLink = () => {
  const location = useLocation();
  const [urlSegments, setUrlSegments] = useState([]);
  // console.log("location", location);
  useEffect(() => {
    const segments = location.pathname.split("/").filter((segment) => segment);
    // console.log("segments", segments);
    setUrlSegments(segments);
  }, [location]);
  const getBreadcrumbLink = (segment, index) => {
    if (segment.toLowerCase() === "dashboard") {
      return "/dashboard/PracticeIQ";
    }

    return `/${urlSegments.slice(0, index + 1).join("/")}`;
  };
  return (
    <div className="d-flex mb-2 align-items-center justify-content-between d-flex-container">
      <div className="align-items-center url_show">
        {urlSegments?.map((segment, index) => (
          <React.Fragment key={index}>
            {index !== 0 && <BiChevronRight />}
            {index === urlSegments.length - 1 ? (
              <span className="text-secondary">
                {segment.split("-").join(" ")}
              </span>
            ) : (
              <Link
                to={getBreadcrumbLink(segment, index)}
                className="text-secondary"
              >
                {segment.split("_").join(" ")}
              </Link>
            )}
          </React.Fragment>
        ))}
      </div>
      <TimeDisplay />
    </div>
  );
};

export default SwitchLink;
