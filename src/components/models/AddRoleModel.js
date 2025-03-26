import * as yup from "yup";

const initialValues = {
  Name: "",
};

const validationSchema = yup.object().shape({
  Name: yup.string().required("Role name is required"),
});
export { initialValues, validationSchema };
