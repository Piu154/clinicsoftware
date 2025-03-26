import * as yup from "yup";

const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const initialValues = {
  OperatoryId: "",
  ProviderId: "",
  days: [],
};

const validationSchema = yup.object().shape({
  OperatoryId: yup.number().required("Operatory  name is required"),
  ProviderId: yup.number().required("Provider   name is required"),
  days: yup.array().required("days is required"),
});
export { initialValues, validationSchema };
