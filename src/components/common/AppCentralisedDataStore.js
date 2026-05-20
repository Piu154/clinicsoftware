import moment from "moment";
import React, { useEffect } from "react";
import { createContext, useState } from "react";
import "moment-timezone";
import { fetchUsers } from "../../redux/getUsers/getUsersSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchRoles } from "../../redux/roleSlices/GetRolesSlice";

export const Context = createContext();

const AppCentralisedDataStore = ({ children }) => {
  const dispatch = useDispatch();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [taxIDValue, setTaxIDValue] = useState("");
  const [userSelected, setUserSelected] = useState(0);
  const [clinicName, setClinicName] = useState(0);
  const [selectedCustomDashboard, setSelectedCustomDashboard] = useState({
    name: "",
    id: 0,
  });
  const [dateRange, setDateRange] = useState([
    moment(new Date()).tz("America/Menominee"),
    moment(new Date()).tz("America/Menominee"),
  ]);
  const { users } = useSelector((state) => state.usersList);
  const { roleList } = useSelector((state) => state.rolesList);
  const token = localStorage.getItem("_t");
  // console.log("users", users);
  const [kpiAddAccess, setKPIAddAccess] = useState(false);
  const [patientInputFieldsValue, setPatientInputFieldsValue] = useState("");
  const [patientInputFields, setPatientInputFields] = useState(0);
  const [inputFieldsValue, setInputFieldsValue] = useState("");
  const [clinicId, setClinicId] = useState(66);
  const [userId, setUserId] = useState(null);
  const [inputFields, setInputFields] = useState(66);
  const [groupByDate, setGroupByDate] = useState(false);
  const [groupByClinic, setGroupByClinic] = useState(false);
  const [isNewPatientActive, setIsNewPatientActive] = useState(false);
  const [user, Setuser] = useState(users);
  const [roles, setRoles] = useState(roleList);
  const [isOpdRecall, setIsOpdRecall] = useState(true);
  const [startDate, setStartDate] = useState(
    moment(new Date()).tz("America/Menominee").format("YYYY-MM-DD"),
  );
  const [endDate, setEndDate] = useState(
    moment(new Date()).tz("America/Menominee").format("YYYY-MM-DD"),
  );
  // console.log('inputFields', inputFields, inputFieldsValue)
  const [defaultDate, setDefaultDate] = useState([
    moment(new Date()).tz("America/Menominee"),
    moment(new Date()).tz("America/Menominee"),
  ]);

  const [ptAcceptFilter, setPTAcceptFilter] = useState(true);

  //////////////// HELP MESSAGE ///////////////////
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [msg, setMsg] = useState("");
  //////////////// HELP MESSAGE ///////////////////
  const [notifications, setNotifications] = useState([]);

  /////////////////////  ADMIN REPORT ////////////////
  const [clinicReport, setClinicReport] = useState({
    id: 0,
    name: "",
  });
  /////////////////////  ADMIN REPORT ////////////////
  const path = window.location.pathname;

  useEffect(() => {
    if (token) {
      dispatch(fetchUsers());
      dispatch(fetchRoles());
    }
  }, [token, dispatch]);
  useEffect(() => {
    Setuser(users);
    setRoles(roleList);
  }, [users, roleList]);
  return (
    <Context.Provider
      value={{
        dateRange,
        setDateRange,
        patientInputFields,
        setPatientInputFields,
        patientInputFieldsValue,
        setPatientInputFieldsValue,
        inputFields,
        setInputFields,
        inputFieldsValue,
        setInputFieldsValue,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        defaultDate,
        setDefaultDate,
        userSelected,
        setUserSelected,
        clinicName,
        setClinicName,
        selectedCustomDashboard,
        setSelectedCustomDashboard,
        kpiAddAccess,
        setKPIAddAccess,
        ptAcceptFilter,
        setPTAcceptFilter,
        isModalOpen,
        setIsModalOpen,
        msg,
        setMsg,
        clinicReport,
        setClinicReport,
        taxIDValue,
        setTaxIDValue,
        clinicId,
        setClinicId,
        userId,
        setUserId,
        groupByDate,
        setGroupByDate,
        groupByClinic,
        setGroupByClinic,

        loginEmail,
        setLoginEmail,
        loginPassword,
        setLoginPassword,
        isNewPatientActive,
        setIsNewPatientActive,
        isOpdRecall,
        setIsOpdRecall,
        user,
        Setuser,
        roles,
        setRoles,
        notifications,
        setNotifications,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default AppCentralisedDataStore;
