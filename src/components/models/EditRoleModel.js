import * as yup from "yup";

const initialValues = {
  name: "",
  isActive: true,
};

const validationSchema = yup.object().shape({
  name: yup.string().required("Role name is required"),
  isActive: yup.boolean().required("active is required"),
});
export { initialValues, validationSchema };
