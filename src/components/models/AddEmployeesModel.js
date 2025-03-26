import * as yup from 'yup';

const initialValues = {
  EmployeeName: '',
  RoleId: '',
};

const validationSchema = yup.object().shape({
  EmployeeName: yup.string().required('Employee name is required.'),
  RoleId: yup.string().required('Role is required.'),
});
export { initialValues, validationSchema };
