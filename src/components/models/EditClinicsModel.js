import * as yup from "yup";
const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;
let regexLat =
  /^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,6})?))/;

// var reg = new RegExp("^-?([1-8]?[1-9]|[1-9]0).{1}d{1,6}");
const validationSchema = yup.object().shape({
  clinicName: yup.string().required("Clinic name is required"),
  organizationId: yup
    .string()
    .nullable()
    .required("Organization name is required"),
  city: yup.string().optional("City  is required"),
  address: yup.string().optional("Address  is required"),
  phoneNumber: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .nullable()
    .required("Phone number is required"),
  zip: yup
    .string()
    .matches(/^[0-9]+$/, "Must be only digits")
    // .min(5, "Must be exactly 5 digits")
    // .max(5, "Must be exactly 5 digits")
    .optional("ZIP Code is required"),
  state: yup.string().optional("State is required"),
  goHighLevelAPIToken: yup.string("").optional("GoHighLevelAPIToken is required").nullable(),
  officeUserEmail: yup.string().optional("Office User Email is required").nullable(),
  newPatientTag: yup.string("").optional("GoHighLevelAPIToken is required").nullable(),
  OPDApikey: yup.string().optional("OPD Api Key is required").nullable(),
  npi: yup.string().optional("Provider NPI is required").nullable(),
  taxId: yup.string().optional("Provider TAXID is required").nullable(),
  active: yup.boolean().required("Active is required"),
  nexHealthlocationId: yup
    .string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .optional("NexHealth location Id is required"),
  longitude: yup
    .string()
    .matches(regexLat, "Must be only digits")
    .optional("Longitude is required"),
  latitude: yup
    .string()
    .matches(regexLat, "Must be only digits")
    .optional("Latitude is required"),
  // redirectionUrlOnAppointment:yup.string().optional(""),
});
export { validationSchema };
