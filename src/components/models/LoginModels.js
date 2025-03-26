import * as yup from "yup";
const initialValues = {
  email: "",
  password: "",
};

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email("Must be a valid email")
    .max(255)
    .required("Email is required"),
  password: yup
    .string()
    .oneOf([yup.ref("password"), null])
    .min(8, "Please should be 8 chars minimum")
    .required("Please provide a valid password"),
});
export { initialValues, validationSchema };
