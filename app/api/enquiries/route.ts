import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export async function POST(request: Request) {
  try {
    const { fullName, mobile, whatsapp, email, fatherName, fatherMobile, level, course } =
      await request.json();

    await connectDB();
    await Enquiry.create({
      fullName, mobile, whatsapp, email, fatherName, fatherMobile, level, course,
    });

    return Response.json({ message: "Enquiry saved" }, { status: 201 });
  } catch (error) {
    console.error(error);

    if (error instanceof mongoose.Error.ValidationError) {
      return Response.json({ message: error.message }, { status: 400 });
    }
    return Response.json({ message: "Something went wrong" }, { status: 500 });
  }
}