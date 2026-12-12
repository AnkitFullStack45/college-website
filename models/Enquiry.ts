import mongoose, { type InferSchemaType, type Model } from "mongoose";

const phone = /^[6-9]\d{9}$/;

const enquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, match: phone },
    whatsapp: { type: String, match: phone },
    email: { type: String, trim: true, lowercase: true },
    fatherName: { type: String, trim: true },
    fatherMobile: { type: String, match: phone },
    course: { type: String},
  },
  { timestamps: true }
);

export type EnquiryType = InferSchemaType<typeof enquirySchema>;

const Enquiry: Model<EnquiryType> =
  (mongoose.models.Enquiry as Model<EnquiryType>) ||
  mongoose.model<EnquiryType>("Enquiry", enquirySchema);

export default Enquiry;