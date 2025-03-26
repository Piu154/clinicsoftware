import * as yup from 'yup';
const phoneRegExp = /^^\d{5}(?:[-\s]\d{4})?$/;

const validationSchema = yup.object().shape({
  name: yup
    .string()
    .matches(/[A-Za-z]/, 'Should contain only alphabets')
    .required('First  name is required'),
  // lastName: yup
  //   .string()
  //   .matches(/[A-Za-z]/, "Should contain only alphabets")
  //   .required("Last name is required"),
  email: yup.string().required('Email  is required'),
  DOB: yup.string().required('Date of birthday is required'),
  // address: yup.string().required("Address is required"),
  city: yup.string().required('City is required'),
  zipCode: yup
    .string()
    .matches(phoneRegExp, 'ZIP Code is not valid')
    .required('ZIP is required'),
  active: yup.string().required('Status is required'),
});
export { validationSchema };
