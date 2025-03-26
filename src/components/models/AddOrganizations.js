import * as yup from "yup";
 const initialValues = {
  OrganizationName: "",
  NexHealthSubdomain: "",
  Active: true,
};

const validationSchema = yup.object().shape({
  OrganizationName: yup.string().required("Organization name is required"),
  NexHealthSubdomain: yup.string().required("NexHealth Subdomain is required"),
  Active: yup.boolean().optional(),
});
export { initialValues, validationSchema };
