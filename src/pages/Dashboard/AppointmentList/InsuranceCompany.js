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
          placement="topRight"
          arrow
          trigger={["click"]}
          overlay={() => (
            <Menu
              className="horizontal-menu"
              items={[
                {
                  label: (
                    <Tooltip placement="top" title="United Credit">
                      <Button
                        onClick={() => redirectUnitedCredit()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          // src="/assets/img/unitedcreditlogo1.png"
                          src={require("../../../assets/img/unitedcreditlogo1.png")}
                          alt="a"
                          style={{ width: "3rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "0",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Flexxbuy">
                      <Button
                        onClick={() => redirectiFlexbuy()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/flexbuy.png"
                          src={require("../../../assets/img/Flexbuy.png")}
                          alt="a"
                          style={{ width: "4rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "1",
                },
                {
                  label: (
                    <Tooltip placement="top" title="I Softpull">
                      <Button
                        onClick={() => redirectiSoftPull()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/iSoftpull.png"
                          src={require("../../../assets/img/iSoftpull.png")}
                          alt="a"
                          style={{ width: "3rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "3",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Dental Financing">
                      <Button
                        onClick={() => redirectDentalFinancing()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/DentalFinancing.png"
                          src={require("../../../assets/img/DentalFinancing.png")}
                          alt="a"
                          style={{ width: "3rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "4",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Lending Club">
                      <Button
                        onClick={() => redirectLendingClub()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/LendingClub.png"
                          src={require("../../../assets/img/LendingClub.png")}
                          alt="a"
                          style={{ width: "4rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "5",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Sunbit">
                      <Button
                        onClick={() => redirectSunbit()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/Sunbit.png"
                          src={require("../../../assets/img/Sunbit.png")}
                          alt="a"
                          style={{ width: "3.5rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "6",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Proceed Finance">
                      <Button
                        onClick={() => redirectProceedFinance()}
                        className=" shadow rounded "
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
                  ),
                  key: "7",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Cherry">
                      <Button
                        onClick={() => redirectCherry()}
                        className=" shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/Cherry.png"
                          src={require("../../../assets/img/Cherry.png")}
                          alt="a"
                          style={{ width: "4rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "8",
                },
                {
                  label: (
                    <Tooltip placement="top" title="Care Credit">
                      <Button
                        onClick={() => redirectCareCredit()}
                        className="shadow rounded "
                        style={{
                          backgroundColor: "white",
                          borderColor: "white",
                        }}
                      >
                        <img
                          //   src="/assets/img/CareCredit.png"
                          src={require("../../../assets/img/CareCredit.png")}
                          alt="a"
                          style={{ width: "3rem" }}
                        />
                      </Button>
                    </Tooltip>
                  ),
                  key: "9",
                },
              ]}
            />
          )}
        >
          <FaMoneyCheck
            className="mx-2 edit_btn"
            style={{
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          />
        </Dropdown>
      </Tooltip>
    </>
  );
};

export default InsuranceCompany;
