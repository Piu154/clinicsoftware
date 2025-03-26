import * as yup from "yup";

const phoneRegExp =
   /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const initialValues = {
   // name: "",
   phoneNumber: "",
   email: "",
};

const validationSchema = yup.object().shape({
   // name: yup.number().required("Operatory  name is required"),
   phoneNumber: yup.number().optional("Phone Number name is required"),
   email: yup.string().optional(" Email is required"),
});
export { initialValues, validationSchema };