import { useState } from "react";
import {
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
  FaClock,
  FaEdit,
  FaEnvelope,
  FaNotesMedical,
  FaPhone,
  FaRobot,
  FaTrash,
  FaUserMd,
} from "react-icons/fa";
import { useDeleteAppointmentMutation } from "../features/apis/appointmentApi";
import toast from "react-hot-toast";

const AppointmentCard = ({ appt }) => {
  const [open, setOpen] = useState(false);

  const [deleteAppointment, { isLoading }] = useDeleteAppointmentMutation();

  const handleDelete = async (id) => {
    try {
      const response = await deleteAppointment(id).unwrap();
      console.log(response);
      toast.success(response?.message || "Deleted Successfully");
    } catch (error) {
      console.log(error);
      toast.error(error?.data?.message || "Failed to Delete Data");
    }
  };

  return (
    <div className="relative bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      {/* Actions */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
          <FaEdit className="text-blue-500" />
        </button>
        <button
          onClick={() => handleDelete(appt?._id)}
          disabled={isLoading}
          className={`${isLoading ? "cursor-not-allowed" : "cursor-pointer"} p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition`}
        >
          <FaTrash
            className={`${isLoading ? "opacity-60" : ""} text-red-500`}
          />
        </button>
      </div>

      {/* Top Section */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={`http://localhost:3000/${appt.patientImage}`}
          alt="patient"
          className="w-14 h-14 rounded-full object-cover border"
        />

        <div>
          <h2 className="text-lg font-semibold">{appt.patientName}</h2>
          <p className="text-xs text-gray-500">Patient Details</p>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm text-gray-700">
        <p className="flex items-center gap-2">
          <FaEnvelope className="text-gray-500" />
          {appt.email}
        </p>

        <p className="flex items-center gap-2">
          <FaPhone className="text-gray-500" />
          {appt.phoneNumber}
        </p>

        <p className="flex items-center gap-2">
          <FaUserMd className="text-gray-500" />
          <strong>{appt.doctorName}</strong>
        </p>

        <p className="flex items-center gap-2">
          <FaCalendarAlt className="text-gray-500" />
          {appt.appointmentDate}
          <FaClock className="ml-3 text-gray-500" />
          {appt.appointmentTime}
        </p>

        <p className="flex items-center gap-2">
          <FaNotesMedical className="text-gray-500" />
          {appt.notes}
        </p>
      </div>

      {/* AI Summary */}
      <div className="mt-5 rounded-xl bg-linear-to-r from-violet-500 to-purple-600 text-white overflow-hidden">
        {/* Header (clickable) */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between p-4 text-left hover:bg-white/10 transition"
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            <FaRobot className="size-5" />
            AI Summary
          </div>

          {open ? <FaChevronUp /> : <FaChevronDown />}
        </button>

        {/* Collapsible Content */}
        <div
          className={`transition-all duration-300 ease-in-out px-4 ${
            open
              ? "max-h-70 pb-4 opacity-100 overflow-y-auto scrollbar-thumb-white"
              : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          {/* STATUS HANDLING */}
          {appt.summaryStatus === "pending" && (
            <div className="flex items-center gap-2 text-sm animate-pulse">
              <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
              Generating smart summary...
            </div>
          )}

          {appt.summaryStatus === "completed" && (
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {appt.summary}
            </p>
          )}

          {appt.summaryStatus === "failed" && (
            <p className="text-sm text-red-200">
              Failed to generate summary. Try again later.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
