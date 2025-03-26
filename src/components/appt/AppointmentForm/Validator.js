import { parsePhoneNumber } from "react-phone-number-input";
// import get from "lodash/get";

// ******************************
export const validator = (values, fieldName) => {
  let errors = {};
  switch (fieldName) {
    case "firstName":
      validateFirstName(values.firstName, errors);
      break;
    case "lastName":
      validateLastName(values.lastName, errors);
      break;
    case "postalCode":
      validatePostalCode(values.postalCode, errors);
      break;
    case "gender":
      validateGender(values.gender, errors);
      break;
    case "dateOfBirth":
      validateDob(values.dateOfBirth, errors);
      break;

    case "email":
      validateEmail(values.email, errors);
      break;
    case "phone":
      validatePhoneNumber(values.phone, errors);
      break;
    default:
  }
  return errors;
};

// ******************************
export function getCountryCode(phoneNumber) {
  return get(parsePhoneNumber(phoneNumber), "country");
}

// ******************************
function validateFirstName(firstName, errors) {
  let result = true;

  if (!firstName) {
    errors.firstName = "First Name is Required";
    result = false;
  }
  return result;
}

// ******************************
function validateLastName(lastName, errors) {
  let result = true;

  if (!lastName) {
    errors.lastName = "Last Name is Required";
    result = false;
  }
  return result;
}
// ******************************
function validatePostalCode(postalCode, errors) {
  let result = true;

  if (!postalCode) {
    errors.postalCode = "Postal Code is Required";
    result = false;
  } else if (postalCode.length < 4) {
    errors.postalCode = "Invalid Postal Code";
  }
  return result;
}
// ******************************
function validateGender(gender, errors) {
  let result = true;

  if (!gender) {
    errors.gender = "Gender is required";
    result = false;
  }
  return result;
}
// ******************************
function validateDob(dateOfBirth, errors) {
  let result = true;

  if (!dateOfBirth) {
    errors.dateOfBirth = "Date of Birth is required";
    result = false;
  }
  return result;
}

// ******************************
function validateEmail(email, errors) {
  let result = true;

  if (!email) {
    errors.email = "Email is Required";
    result = false;
  } else {
    const re =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    result = re.test(String(email).toLowerCase());
    if (!result) errors.email = "Invalid Email address";
  }
  return result;
}

// ******************************
function validatePhoneNumber(phone, errors) {
  let result = true;
  const phoneObject = parsePhoneNumber(phone);
  if (!phoneObject) {
    errors.phone = "Invalid Phone number";
    result = false;
  }
  return result;
}
