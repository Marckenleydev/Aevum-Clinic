import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBooking extends Document {
  fullName: string;
  email: string;
  phone: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  notes?: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    fullName: { type: String, required: true },
    email:    { type: String, required: true },
    phone:    { type: String, required: true },
    doctor:   { type: String, required: true },
    specialty:{ type: String, required: true },
    date:     { type: String, required: true },
    time:     { type: String, required: true },
    notes:    { type: String },
    status:   { type: String, enum: ["pending","confirmed","cancelled"], default: "pending" },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;