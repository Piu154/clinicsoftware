import React from "react";
import { FaMoneyCheck } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Tooltip, Dropdown, Menu } from "antd";

const InsuranceCompany = ({ params }) => {
  const redirectUnitedCredit = () => {
    // console.log('params', params)
    const baseUrl = "https://www.unitedcredit.com/applyforcredit";
    const queryParams = [
      "ptl=true",
      "pid=0010y00001ei4Go",
      "rep=25470",
      `firstname=${params?.firstname}`,
      `lastname=${params?.lastname}`,
      `email=${params?.email}`,
      `dobmonth=${(params?.birthdate).split("-")[1]}`,
      `dobdate=${(params?.birthdate).split("-")[2]}`,
      `dobyear=${(params?.birthdate).split("-")[0]}`,
      `address=${params?.address}`,
      `city=${params?.city}`,
      `state=${params?.state}`,
      `phone=${params?.phoneNumber}`,
      `zipcode=${params?.zipCode}`,
      `securitycode=${params?.ssn}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectiSoftPull = () => {
    // console.log('params', params)
    const baseUrl = "https://secure.isoftpull.com/";
    const queryParams = [
      "l=NCAjt",
      `firstname=${params?.firstname}`,
      `lastname=${params?.lastname}`,
      `email=${params?.email}`,
      // `dobmonth=${(params?.birthdate).split('-')[1]}`,
      // `dobdate=${(params?.birthdate).split('-')[2]}`,
      // `dobyear=${(params?.birthdate).split('-')[0]}`,
      `address=${params?.address}`,
      `city=${params?.city}`,
      `state=${params?.state}`,
      `phone=${params?.phoneNumber}`,
      `zipcode=${params?.zipCode}`,
      // `lastname=${params?.name}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectiFlexbuy = () => {
    // console.log('params', params)
    const baseUrl =
      "https://app.flexxbuy.com/affordable-dentist-near-me/apply/";
    const queryParams = [
      `firstname=${params?.firstname}`,
      `lastname=${params?.lastname}`,
      `email=${params?.email}`,
      `dobmonth=${(params?.birthdate).split("-")[1]}`,
      `dobdate=${(params?.birthdate).split("-")[2]}`,
      `dobyear=${(params?.birthdate).split("-")[0]}`,
      `address=${params?.address}`,
      `city=${params?.city}`,
      `state=${params?.state}`,
      `phone=${params?.phoneNumber}`,
      `zipcode=${params?.zipCode}`,
      `securitycode=${params?.ssn}`,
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
      `firstname=${params?.firstname}`,
      `lastname=${params?.lastname}`,
      `email=${params?.email}`,
      // `dobmonth=${(params?.birthdate).split('-')[1]}`,
      // `dobdate=${(params?.birthdate).split('-')[2]}`,
      // `dobyear=${(params?.birthdate).split('-')[0]}`,
      `address=${params?.address}`,
      `city=${params?.city}`,
      `state=${params?.state}`,
      `phone=${params?.phoneNumber}`,
      `zipcode=${params?.zipCode}`,
      // `lastname=${params?.name}`,
    ];

    const newUrl = `${baseUrl}?${queryParams.join("&")}`;

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  const redirectCareCredit = () => {
    const newUrl = "https://www.carecreditprovidercenter.com/portal/login";

    // Open the new URL in a new window
    window.open(newUrl, "_blank");
  };

  return (
    <>
      <Tooltip placement="right" title="Insurance Company">
        <Dropdown
          placement="topLeft"
          arrow
          trigger={["click"]}
          overlay={
            <div className="insurance-dropdown-container">
              {[
                {
                  src: require("../../../assets/img/unitedcreditlogo1.png"),
                  title: "United Credit",
                  action: redirectUnitedCredit,
                  width: "3rem",
                },
                {
                  src: require("../../../assets/img/Flexbuy.png"),
                  title: "Flexxbuy",
                  action: redirectiFlexbuy,
                  width: "4rem",
                },
                {
                  src: require("../../../assets/img/iSoftpull.png"),
                  title: "I Softpull",
                  action: redirectiSoftPull,
                  width: "3rem",
                },
                {
                  src: require("../../../assets/img/DentalFinancing.png"),
                  title: "Dental Financing",
                  action: redirectDentalFinancing,
                  width: "3rem",
                },
                {
                  src: require("../../../assets/img/LendingClub.png"),
                  title: "Lending Club",
                  action: redirectLendingClub,
                  width: "4rem",
                },
                {
                  src: require("../../../assets/img/Sunbit.png"),
                  title: "Sunbit",
                  action: redirectSunbit,
                  width: "3.5rem",
                },
                {
                  src: "https://encrypted-tbn1.gstatic.com/favicon-tbn?q=tbn%3AANd9GcTlQI3zkuybIqUiRYEu6TcpkRJP7ImCJswapx-o_Kgbcdju6kqVwV3DUWkCqtHDjp3ayRlqZzHMdEeIHPIi2v22iFHsJggzYG-xBw4AUcQt8vQ",
                  title: "Proceed Finance",
                  action: redirectProceedFinance,
                  width: "2rem",
                },
                {
                  src: require("../../../assets/img/Cherry.png"),
                  title: "Cherry",
                  action: redirectCherry,
                  width: "4rem",
                },
                {
                  src: require("../../../assets/img/CareCredit.png"),
                  title: "Care Credit",
                  action: redirectCareCredit,
                  width: "3rem",
                },
              ].map((item, idx) => (
                <Tooltip key={idx} placement="top" title={item.title}>
                  <Button
                    onClick={item.action}
                    className="shadow rounded insurance-logo-btn"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      style={{ width: item.width }}
                    />
                  </Button>
                </Tooltip>
              ))}
            </div>
          }
        >
          <FaMoneyCheck
            className="mx-2 edit_btn"
            style={{ fontSize: "1.5rem", cursor: "pointer" }}
          />
        </Dropdown>
      </Tooltip>
    </>
  );
};

export default InsuranceCompany;
