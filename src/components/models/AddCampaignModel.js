import * as yup from "yup";

const initialValues = {
   campaignName: "",
   selectCampaign: "",
   tag: "",
   dateRange: ["", ""]
};

const validationSchema = yup.object().shape({
   campaignName: yup.string().required("Campaign Name is required"),
   selectCampaign: yup.string().required("Campaign is required"),
   tag: yup.string().required("Tag is required"),
   dateRange: yup.array()
    .required("Start and end dates are required") // Ensure array itself is required
});
export { initialValues, validationSchema };