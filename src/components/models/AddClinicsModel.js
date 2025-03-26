import * as yup from "yup";

const initialValues = {
  ClinicName: "",
  OrganizationName: "",
  Active: true,
  City: "",
  Address: "",
  PhoneNumber: "",
  Zip: "",
  State: "",
  RedirectionUrlOnAppointment: "",
  NexHealthlocationId: "",
  Longitude: "",
  Latitude: "",
  OfficeUserEmail: "",
  GoHighLevelAPIToken: "",
  NewPatientTag: "",
  CustomFieldId: "",
  ProviderNPI: "",
  ProviderTAXID: "",
  OPDApikey: "",
};

const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;
let regexLat =
  /^(\\+|-)?(?:90(?:(?:\\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\\.[0-9]{1,6})?))/;
const validationSchema = yup.object().shape({
  ClinicName: yup.string().required("Clinic  name is required"),
  OrganizationName: yup.string().required("Organization name is required"),
  City: yup.string().optional("City  is required"),
  Address: yup.string().optional("Address  is required"),
  PhoneNumber: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("Phone number is required"),
  Zip: yup
    .string()
    .matches(/^[0-9]+$/, "Must be only digits")
    // .min(5, "Must be exactly 5 digits")
    // .max(5, "Must be exactly 5 digits")
    .optional("ZIP Code is required"),
  State: yup.string().optional("State is required"),
  goHighLevelAPIToken: yup.string().optional("GoHighLevelAPIToken is required"),
  NewPatientTag: yup.string().optional("newPatient is required"),
  // CustomFieldId: yup.string().optional("Custom Field is required").nullable(),
  OfficeUserEmail: yup.string().optional("Office User Email is required"),
  OPDApikey: yup.string().optional("OPD Api Key is required").nullable(),
  ProviderNPI: yup.string().optional("Provider NPI is required").nullable(),
  TaxID: yup.string().optional("Provider TAXID is required").nullable(),
  Active: yup.boolean().required("Active is required"),
  RedirectionUrlOnAppointment: yup
    .string()
    .optional("Redirection URL is required"),
  NexHealthlocationId: yup
    .string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .optional("NexHealth location Id is required"),
  Longitude: yup
    .string()
    .matches(regexLat, "Must be only digits")
    .optional("Longitude is required"),
  Latitude: yup
    .string()
    .matches(regexLat, "Must be only digits")
    .optional("Latitude is required"),
});
export { initialValues, validationSchema };
