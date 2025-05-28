import { Tooltip } from "antd";
import moment from "moment";
import React, { useEffect } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";

const Details = ({ clinicId }) => {
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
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
        (state) => state.abbreviation === stateValue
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
      })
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
    const newUrl = "https://www.proceedfinance.com/admin/admin/login";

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

  return (
    <div>
      <Row className="patient_basic_details p-2">
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Date Entered{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.dateEntered === null
            ? "...."
            : moment(practiceIQTxPatientOverview?.dateEntered).format(
                "MM-DD-YYYY"
              )}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Date Of Birth{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.birthdate === ""
            ? "...."
            : moment(practiceIQTxPatientOverview?.birthdate).format(
                "MM-DD-YYYY"
              )}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Social Security Number{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.ssn === null
            ? "...."
            : practiceIQTxPatientOverview?.ssn}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Address{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.address === ""
            ? "...."
            : practiceIQTxPatientOverview?.address}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          City{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.city === ""
            ? "...."
            : practiceIQTxPatientOverview?.city}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          State{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.state === ""
            ? "...."
            : getFullState(practiceIQTxPatientOverview?.state)}{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Zipcode{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp;{" "}
          {practiceIQTxPatientOverview?.zipcode === ""
            ? "...."
            : practiceIQTxPatientOverview?.zipcode}{" "}
        </Col>
      </Row>
      <div className="d-flex">
        <Tooltip placement="top" title="United Credit">
          <Button
            onClick={redirectUnitedCredit}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/unitedcreditlogo1.png")}
              alt="a"
              style={{ width: "2rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Flexxbuy">
          <Button
            onClick={redirectFlexxbuy}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/Flexbuy.png")}
              alt="a"
              style={{ width: "3rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="I Softpull">
          <Button
            onClick={redirectiSoftPull}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/iSoftpull.png")}
              alt="a"
              style={{ width: "2rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Dental Financing">
          <Button
            onClick={redirectDentalFinancing}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/DentalFinancing.png")}
              alt="a"
              style={{ width: "2rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Lending Club">
          <Button
            onClick={redirectLendingClub}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/LendingClub.png")}
              alt="a"
              style={{ width: "3rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Sunbit">
          <Button
            onClick={redirectSunbit}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/Sunbit.png")}
              alt="a"
              style={{ width: "2.5rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Proceed Finance">
          <Button
            onClick={redirectProceedFinance}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src="https://encrypted-tbn1.gstatic.com/favicon-tbn?q=tbn%3AANd9GcTlQI3zkuybIqUiRYEu6TcpkRJP7ImCJswapx-o_Kgbcdju6kqVwV3DUWkCqtHDjp3ayRlqZzHMdEeIHPIi2v22iFHsJggzYG-xBw4AUcQt8vQ"
              alt="a"
              style={{ width: "2rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Cherry">
          <Button
            onClick={redirectCherry}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/Cherry.png")}
              alt="a"
              style={{ width: "3rem" }}
            />
          </Button>
        </Tooltip>
        <Tooltip placement="top" title="Care Credit">
          <Button
            onClick={redirectCareCredit}
            className="mr-1 shadow rounded align-items-center d-flex "
            style={{
              backgroundColor: "white",
              borderColor: "white",
            }}
          >
            <img
              src={require("../../../assets/img/CareCredit.png")}
              alt="a"
              style={{ width: "3rem" }}
            />
          </Button>
        </Tooltip>
      </div>

      <br />
      <Row className="patient_basic_details p-2">
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Referral{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Insurance{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Benefits{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Deductible{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Group Name{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Group Number{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Member ID{" "}
        </Col>{" "}
        <Col lg={8} sm={8} md={8} className="detail">
          : &nbsp; &nbsp; ....{" "}
        </Col>
        <Col lg={4} sm={4} md={4} className="detail">
          {" "}
          Tag Added{" "}
        </Col>{" "}
        <Col
          col-12
          lg={8}
          sm={4}
          md={4}
          className="detail"
          style={{
            display: "flex ",
          }}
        >
          <p>: &nbsp; &nbsp; &nbsp;</p>
          <p style={{ fontSize: "19px", marginLeft: "-5px" }}>
            {practiceIQTxPatientOverview?.tags?.length
              ? practiceIQTxPatientOverview.tags.join(", ")
              : "...."}
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default Details;
