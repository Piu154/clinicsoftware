import moment from "moment";
import React, { useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import AddChartNumber from "./AddChartNumber";
import EditChartNumber from "./EditChartNumber";
import { Tooltip } from "antd";
import { BiEditAlt } from "react-icons/bi";
const Details = ({ clinicId, patientOverViewData }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList,
  );
  const [chartNumberToEdit, setChartNumberToEdit] = useState("");

  const { addTagData } = useSelector((state) => state.addTagSlices);
  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview);
  const dispatch = useDispatch();
  const stateAbbreviation = [
    { name: "Alabama", abbreviation: "AL" },
    { name: "Alaska", abbreviation: "AK" },
    { name: "American samoa", abbreviation: "AS" },
    { name: "Arizona", abbreviation: "AZ" },
    { name: "Arkansas", abbreviation: "AR" },
    { name: "California", abbreviation: "CA" },
    { name: "Colorado", abbreviation: "CO" },
    { name: "Connecticut", abbreviation: "CT" },
    { name: "Delaware", abbreviation: "DE" },
    { name: "District of columbia", abbreviation: "DC" },
    { name: "Federated states of micronesia", abbreviation: "FM" },
    { name: "Florida", abbreviation: "FL" },
    { name: "Georgia", abbreviation: "GA" },
    { name: "Guam", abbreviation: "GU" },
    { name: "Hawaii", abbreviation: "HI" },
    { name: "Idaho", abbreviation: "ID" },
    { name: "Illinois", abbreviation: "IL" },
    { name: "Indiana", abbreviation: "IN" },
    { name: "Iowa", abbreviation: "IA" },
    { name: "Kansas", abbreviation: "KS" },
    { name: "Kentucky", abbreviation: "KY" },
    { name: "Louisiana", abbreviation: "LA" },
    { name: "Maine", abbreviation: "ME" },
    { name: "Marshall islands", abbreviation: "MH" },
    { name: "Maryland", abbreviation: "MD" },
    { name: "Massachusetts", abbreviation: "MA" },
    { name: "Michigan", abbreviation: "MI" },
    { name: "Minnesota", abbreviation: "MN" },
    { name: "Mississippi", abbreviation: "MS" },
    { name: "Missouri", abbreviation: "MO" },
    { name: "Montana", abbreviation: "MT" },
    { name: "Nebraska", abbreviation: "NE" },
    { name: "Nevada", abbreviation: "NV" },
    { name: "New hampshire", abbreviation: "NH" },
    { name: "New jersey", abbreviation: "NJ" },
    { name: "New mexico", abbreviation: "NM" },
    { name: "New york", abbreviation: "NY" },
    { name: "North carolina", abbreviation: "NC" },
    { name: "North dakota", abbreviation: "ND" },
    { name: "Northern mariana islands", abbreviation: "MP" },
    { name: "Ohio", abbreviation: "OH" },
    { name: "Oklahoma", abbreviation: "OK" },
    { name: "Oregon", abbreviation: "OR" },
    { name: "Palau", abbreviation: "PW" },
    { name: "Pennsylvania", abbreviation: "PA" },
    { name: "Puerto rico", abbreviation: "PR" },
    { name: "Rhode island", abbreviation: "RI" },
    { name: "South carolina", abbreviation: "SC" },
    { name: "South dakota", abbreviation: "SD" },
    { name: "Tennessee", abbreviation: "TN" },
    { name: "Texas", abbreviation: "TX" },
    { name: "Utah", abbreviation: "UT" },
    { name: "Vermont", abbreviation: "VT" },
    { name: "Virgin islands", abbreviation: "VI" },
    { name: "Virginia", abbreviation: "VA" },
    { name: "Washington", abbreviation: "WA" },
    { name: "West virginia", abbreviation: "WV" },
    { name: "Wisconsin", abbreviation: "WI" },
    { name: "Wyoming", abbreviation: "WY" },
  ];

  const getFullState = (stateValue) => {
    if (stateValue) {
      const matchingState = stateAbbreviation.find(
        (state) => state.abbreviation === stateValue,
      );
      return matchingState ? matchingState.name : stateValue;
    }
    return stateValue;
  };
  useEffect(() => {
    dispatch(
      fetchAddTag({
        clinicId,
        Inactive: false,
      }),
    );
  }, []);

  const redirectUnitedCredit = () => {
    // console.log('params', practiceIQTxPatientOverview)
    const baseUrl = "https://www.unitedcredit.com/applyforcredit";
    const queryParams = [
      "ptl=true",
      "pid=0010y00001ei4Go",
      "rep=25470",
      `firstname=${practiceIQTxPatientOverview?.firstName}`,
      `lastname=${practiceIQTxPatientOverview?.lastName}`,
      `email=${practiceIQTxPatientOverview?.email}`,
      `dobmonth=${(practiceIQTxPatientOverview?.birthdate).split("-")[1]}`,
      `dobdate=${(practiceIQTxPatientOverview?.birthdate).split("-")[2]}`,
      `dobyear=${(practiceIQTxPatientOverview?.birthdate).split("-")[0]}`,
      `address=${practiceIQTxPatientOverview?.address}`,
      `city=${practiceIQTxPatientOverview?.city}`,
      `state=${practiceIQTxPatientOverview?.state}`,
      `phone=${practiceIQTxPatientOverview?.phoneNumber}`,
      `zipcode=${practiceIQTxPatientOverview?.zipcode}`,
      `securitycode=${practiceIQTxPatientOverview?.ssn}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };
  // console.log('practiceIQTxPatientOverview', practiceIQTxPatientOverview)

  const redirectiSoftPull = () => {
    // console.log('practiceIQTxPatientOverview', practiceIQTxPatientOverview)
    const baseUrl = "https://secure.isoftpull.com/";
    const queryParams = [
      "l=NCAjt",
      `firstname=${practiceIQTxPatientOverview?.firstName}`,
      `lastname=${practiceIQTxPatientOverview?.lastName}`,
      `email=${practiceIQTxPatientOverview?.email}`,
      `address=${practiceIQTxPatientOverview?.address}`,
      `city=${practiceIQTxPatientOverview?.city}`,
      `state=${practiceIQTxPatientOverview?.state}`,
      `phone=${practiceIQTxPatientOverview?.phoneNumber}`,
      `zipcode=${practiceIQTxPatientOverview?.zipcode}`,
      // `lastname=${practiceIQTxPatientOverview?.name}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectFlexxbuy = () => {
    const baseUrl =
      "https://app.flexxbuy.com/affordable-dentist-near-me/apply/";
    const queryParams = [
      `firstname=${practiceIQTxPatientOverview?.firstName}`,
      `lastname=${practiceIQTxPatientOverview?.lastName}`,
      `email=${practiceIQTxPatientOverview?.email}`,
      `dobmonth=${(practiceIQTxPatientOverview?.birthdate).split("-")[1]}`,
      `dobdate=${(practiceIQTxPatientOverview?.birthdate).split("-")[2]}`,
      `dobyear=${(practiceIQTxPatientOverview?.birthdate).split("-")[0]}`,
      `address=${practiceIQTxPatientOverview?.address}`,
      `city=${practiceIQTxPatientOverview?.city}`,
      `state=${practiceIQTxPatientOverview?.state}`,
      `phone=${practiceIQTxPatientOverview?.phoneNumber}`,
      `zipcode=${practiceIQTxPatientOverview?.zipcode}`,
      `securitycode=${practiceIQTxPatientOverview?.ssn}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectDentalFinancing = () => {
    const newUrl =
      "https://dfprod.b2clogin.com/dfprod.onmicrosoft.com/b2c_1_signup_signin/oauth2/v2.0/authorize?client_id=1d575b2c-4ca7-4fe0-9634-dcb2dfea8058&scope=openid%20email%20profile%20https%3A%2F%2Fdfprod.onmicrosoft.com%2Fapi%2Fread%20https%3A%2F%2Fdfprod.onmicrosoft.com%2Fapi%2Fwrite%20offline_access&redirect_uri=https%3A%2F%2Fapp.dentalfinance.com&client-request-id=2be68a27-b7ca-49ca-a1a7-581eff5a23ea&response_mode=fragment&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=2.16.1&x-client-OS=&x-client-CPU=&client_info=1&code_challenge=eF3Swos9YyCD-2jb5Cq9aSWUR9Cu9zOdhYWdRqo4A-M&code_challenge_method=S256&nonce=106b3791-4573-4657-8a69-ee128552d3d4&state=eyJpZCI6ImYwNDAzNjQxLWNjZTQtNGVkYy04YTE1LWM1ZjExOWRmNzcwNyIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D%7C%2F";

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectLendingClub = () => {
    const newUrl =
      "https://www.lendingclub.com/patientsolutions/enroll/create-account";

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectProceedFinance = () => {
    if (!practiceIQTxPatientOverview) {
      return;
    }

    const baseUrl = "https://www.proceedfinance.com/application/create";

    const queryParams = [
      `firstname=${encodeURIComponent(
        practiceIQTxPatientOverview.firstName || "",
      )}`,
      `lastname=${encodeURIComponent(
        practiceIQTxPatientOverview.lastName || "",
      )}`,
      `email=${encodeURIComponent(practiceIQTxPatientOverview.email || "")}`,
      `phone=${encodeURIComponent(
        practiceIQTxPatientOverview.phoneNumber || "",
      )}`,
      `dob=${encodeURIComponent(
        practiceIQTxPatientOverview.dateOfBirth || "",
      )}`,
      `ssn=${encodeURIComponent(practiceIQTxPatientOverview.ssn || "")}`,
      `loanAmount=${encodeURIComponent(
        practiceIQTxPatientOverview.loanAmount || "",
      )}`,
      `extraIncome=${encodeURIComponent(
        practiceIQTxPatientOverview.extraIncome || "",
      )}`,
      `patientName=${encodeURIComponent(
        practiceIQTxPatientOverview.patientName || "",
      )}`,
      `housing=${encodeURIComponent(
        practiceIQTxPatientOverview.housing || "",
      )}`,
      `relationship=${encodeURIComponent(
        practiceIQTxPatientOverview.relationship || "",
      )}`,
      `address=${encodeURIComponent(
        practiceIQTxPatientOverview.address || "",
      )}`,
      `city=${encodeURIComponent(practiceIQTxPatientOverview.city || "")}`,
      `state=${encodeURIComponent(practiceIQTxPatientOverview.state || "")}`,
      `zipcode=${encodeURIComponent(
        practiceIQTxPatientOverview.zipcode || "",
      )}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectSunbit = () => {
    const newUrl = "https://partners.sunbit.com/login";

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectCherry = () => {
    const baseUrl = "https://practice.withcherry.com/login";
    const queryParams = [
      `firstname=${practiceIQTxPatientOverview?.firstName}`,
      `lastname=${practiceIQTxPatientOverview?.lastName}`,
      `email=${practiceIQTxPatientOverview?.email}`,
      `address=${practiceIQTxPatientOverview?.address}`,
      `city=${practiceIQTxPatientOverview?.city}`,
      `state=${practiceIQTxPatientOverview?.state}`,
      `phone=${practiceIQTxPatientOverview?.phoneNumber}`,
      `zipcode=${practiceIQTxPatientOverview?.zipcode}`,
      // `lastname=${practiceIQTxPatientOverview?.name}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;
    // console.log('newUrl', newUrl)
    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectCareCredit = () => {
    const newUrl = "https://www.carecreditprovidercenter.com/portal/login";

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };
  const handleAddChartNumber = () => {
    setShowAdd(true);
  };
  const handelEditShow = (chartNumber) => {
    setShowEdit(true); // show modal
    setChartNumberToEdit(chartNumber); // store the chart number to pass to the modal
  };
  const maskSubscriberId = (id) => {
    if (!id) return "";
    const str = id.toString();
    if (str.length <= 5) return "*".repeat(str.length);
    return "*".repeat(5) + str.slice(5);
  };
  const cleanGroupName = (name) => {
    if (!name) return "";
    return name
      .replace(/^"+|"+$/g, "")
      .replace(/\\"/g, "")
      .replace(/"/g, "");
  };
  return (
    <div>
      {/* FIRST DETAIL ROW */}
      <Row className="patient_basic_details p-2">
        {[
          {
            label: "Date Entered",
            value: practiceIQTxPatientOverview?.dateEntered
              ? moment(practiceIQTxPatientOverview?.dateEntered).format(
                  "MM-DD-YYYY",
                )
              : "....",
          },
          {
            label: "Date Of Birth",
            value: practiceIQTxPatientOverview?.birthdate
              ? moment(practiceIQTxPatientOverview?.birthdate).format(
                  "MM-DD-YYYY",
                )
              : "....",
          },
          {
            label: "Social Security Number",
            value: practiceIQTxPatientOverview?.ssn || "....",
          },
          {
            label: "Chart Number",
            value: practiceIQTxPatientOverview?.opdPatNum || null, // keep null if missing
          },
          {
            label: "Address",
            value: practiceIQTxPatientOverview?.address || "....",
          },
          { label: "City", value: practiceIQTxPatientOverview?.city || "...." },
          {
            label: "State",
            value: getFullState(practiceIQTxPatientOverview?.state) || "....",
          },
          {
            label: "Zipcode",
            value: practiceIQTxPatientOverview?.zipcode || "....",
          },
        ].map((item, index) => (
          <Col
            key={index}
            xs={12}
            className="d-flex mb-2 align-items-center detail-line"
          >
            <div className="label flex-shrink-0" style={{ width: "40%" }}>
              {item.label}
            </div>
            <div
              className="value"
              style={{ width: "60%", display: "flex", gap: "0.35rem" }}
            >
              <span>:</span>
              {item.label === "Chart Number" ? (
                item.value ? (
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    {item.value}
                    {/* <Tooltip placement="right" title="Edit Chart Number">
                      <BiEditAlt
                        className="edit_btn"
                        style={{ fontSize: "1rem", cursor: "pointer" }}
                        onClick={() => handelEditShow(item.value)}
                      />
                    </Tooltip> */}
                  </span>
                ) : (
                  // <Button
                  //   size="small"
                  //   onClick={() => handleAddChartNumber()}
                  //   className="custom-compare-btnn"
                  // >
                  //   Add Chart Number
                  // </Button>
                  <></>
                )
              ) : (
                <span>{item.value || "...."}</span> // for all other rows, just show value
              )}
            </div>
          </Col>
        ))}
      </Row>

      {/* PAYMENT TOOLS */}
      <div className="d-flex flex-wrap justify-content-start gap-2 mt-3 mb-3">
        {[
          {
            title: "United Credit",
            src: require("../../../assets/img/unitedcreditlogo1.png"),
            onClick: redirectUnitedCredit,
          },
          {
            title: "Flexxbuy",
            src: require("../../../assets/img/Flexbuy.png"),
            onClick: redirectFlexxbuy,
            width: "3rem",
          },
          {
            title: "I Softpull",
            src: require("../../../assets/img/iSoftpull.png"),
            onClick: redirectiSoftPull,
          },
          {
            title: "Dental Financing",
            src: require("../../../assets/img/DentalFinancing.png"),
            onClick: redirectDentalFinancing,
          },
          {
            title: "Lending Club",
            src: require("../../../assets/img/LendingClub.png"),
            onClick: redirectLendingClub,
            width: "3rem",
          },
          {
            title: "Sunbit",
            src: require("../../../assets/img/Sunbit.png"),
            onClick: redirectSunbit,
            width: "2.5rem",
          },
          {
            title: "Proceed Finance",
            src: "https://ugc.production.linktr.ee/I4QvdM0S0uibeBDUfdYQ_vL2Bp9h1YXF4HmW5?io=true&size=avatar-v3_0",
            onClick: redirectProceedFinance,
          },
          {
            title: "Cherry",
            src: require("../../../assets/img/Cherry.png"),
            onClick: redirectCherry,
            width: "3rem",
          },
          {
            title: "Care Credit",
            src: require("../../../assets/img/CareCredit.png"),
            onClick: redirectCareCredit,
            width: "3rem",
          },
        ]
          .sort((a, b) => a.title.localeCompare(b.title)) // 🔹 Alphabetical sort
          .map((tool, index) => (
            <Tooltip key={index} placement="top" title={tool.title}>
              <Button
                onClick={tool.onClick}
                className="shadow rounded d-flex align-items-center justify-content-center"
                style={{
                  backgroundColor: "white",
                  borderColor: "white",
                  padding: "0.5rem",
                  width: "4.5rem",
                  height: "4.5rem",
                }}
              >
                <img
                  src={tool.src}
                  alt={tool.title}
                  style={{ width: tool.width || "2rem", objectFit: "contain" }}
                />
              </Button>
            </Tooltip>
          ))}
      </div>

      {/* SECOND DETAIL ROW */}
      <Row className="patient_basic_details p-2">
        {[
          { label: "Referral", value: "...." },
          { label: "Insurance", value: practiceIQTxPatientOverview?.insurance },
          { label: "Benefits", value: "...." },
          { label: "Deductible", value: "...." },
          {
            label: "Group Name",
            value: cleanGroupName(practiceIQTxPatientOverview?.groupName),
          },
          {
            label: "Group Number",
            value: practiceIQTxPatientOverview?.groupNum,
          },
          {
            label: "Member ID",
            value: maskSubscriberId(practiceIQTxPatientOverview?.subscriberID),
          },
          {
            label: "Tag Added",
            value:
              practiceIQTxPatientOverview?.tags?.length > 0
                ? practiceIQTxPatientOverview.tags.join(", ")
                : "....",
          },
        ].map((item, index) => (
          <Col
            key={index}
            xs={12}
            className="d-flex mb-2 align-items-center detail-line"
          >
            <div className="label flex-shrink-0" style={{ width: "40%" }}>
              {item.label}
            </div>
            <div
              className="value"
              style={{ width: "60%", display: "flex", gap: "0.25rem" }}
            >
              <span>:</span>
              <span>{item.value}</span>
            </div>
          </Col>
        ))}
      </Row>
      <AddChartNumber
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        patientOverViewData={patientOverViewData}
      />
      <EditChartNumber
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        chartNumberEdited={chartNumberToEdit}
        patientOverViewData={patientOverViewData}
      />
    </div>
  );
};

export default Details;
