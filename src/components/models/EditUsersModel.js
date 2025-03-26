import * as yup from "yup";
const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const validationSchema = yup.object().shape({
  firstName: yup.string().matches(/[A-Za-z]/, "Should contain only alphabets").required("First  name is required"),
  lastName: yup.string().matches(/[A-Za-z]/, "Should contain only alphabets").required("Last name is required"),
  email: yup.string().required("Email  is required"),
  phoneNumber: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("Phone number is required"),
  roleId: yup.string().required("Role is required"),
  active: yup.string().required("Status is required"),
  // location: yup.required("Location is required"),
});
export { validationSchema };