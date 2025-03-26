import * as yup from "yup";
const validationSchema = yup.object().shape({
  operatoryId: yup.number().required("Operatory  name is required"),
  providerId: yup.number().required("Provider name is required"),

});
export { validationSchema };
