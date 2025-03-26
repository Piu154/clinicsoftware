import * as yup from "yup";
 const initialValues = {
  organizationName: "",
  nexHealthSubdomain: "",
  active: true,
};

const validationSchema = yup.object().shape({
  organizationName: yup.string().required("Organization name is required"),
  nexHealthSubdomain: yup.string().required("NexHealth Subdomain is required"),
  active: yup.boolean().optional(),
});
export { initialValues, validationSchema };
