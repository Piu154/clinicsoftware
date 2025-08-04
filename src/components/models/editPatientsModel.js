import * as yup from "yup";

const zipCodeRegExp = /^\d{5}(?:[-\s]?\d{4})?$/;

const validationSchema = yup.object().shape({
  name: yup
    .string()
    .matches(/[A-Za-z]/, "Should contain only alphabets")
    .required("First name is required"),
  email: yup.string().required("Email is required"),
  city: yup.string().required("City is required"),
  zipCode: yup
    .string()
    .matches(zipCodeRegExp, "ZIP Code is not valid")
    .required("ZIP is required"),
  active: yup.mixed().required("Status is required"),
});

export { validationSchema };
