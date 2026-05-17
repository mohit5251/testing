import { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { useAddAppointmentMutation } from "../features/apis/appointmentApi";
import toast from "react-hot-toast";

const AddAppointmentFrom = ({ open, setOpen }) => {
  const [addAppointment, { isLoading }] = useAddAppointmentMutation();

  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    phoneNumber: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    notes: "",
    patientImage: null,
  });

  const [errors, setErrors] = useState({});

  // validation function
  const validate = () => {
    const newErrors = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = "Patient name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (formData.phoneNumber.length < 10) {
      newErrors.phoneNumber = "Must be at least 10 digits";
    }

    if (!formData.doctorName) {
      newErrors.doctorName = "Doctor name is required";
    }

    if (!formData.appointmentDate) {
      newErrors.appointmentDate = "Date is required";
    }

    if (!formData.appointmentTime) {
      newErrors.appointmentTime = "Time is required";
    }

    if (!formData.notes) {
      newErrors.appointmentTime = "Notes is required";
    }

    return newErrors;
  };

  // handle change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "patientImage") {
      setFormData((prev) => ({
        ...prev,
        patientImage: files[0],
      }));
    } else if (name === "phoneNumber" && isNaN(value)) {
      return;
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const validationErrors = validate();

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      const data = new FormData();

      data.append("patientName", formData.patientName);
      data.append("email", formData.email);
      data.append("phoneNumber", formData.phoneNumber);
      data.append("doctorName", formData.doctorName);
      data.append("appointmentDate", formData.appointmentDate);
      data.append("appointmentTime", formData.appointmentTime);
      data.append("notes", formData.notes);

      if (formData.patientImage) {
        data.append("patientImage", formData.patientImage);
      }

      const response = await addAppointment(data).unwrap();

      console.log(response);

      toast.success(response?.message || "Appointment added successfully");

      // reset form
      setFormData({
        patientName: "",
        email: "",
        phoneNumber: "",
        doctorName: "",
        appointmentDate: "",
        appointmentTime: "",
        notes: "",
        patientImage: null,
      });

      setOpen(false);
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-lg p-6 relative animate-fadeIn max-h-300">
            {/* Close */}
            <button
              onClick={() => {
                setOpen(false);
                setErrors({});
                setFormData({
                  patientName: "",
                  email: "",
                  phoneNumber: "",
                  doctorName: "",
                  appointmentDate: "",
                  appointmentTime: "",
                  notes: "",
                  patientImage: null,
                });
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-black cursor-pointer"
            >
              <RxCross1 className="size-5" />
            </button>

            <h2 className="text-xl font-semibold mb-4">Add Appointment</h2>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Patient Name */}
              <div>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="Patient Name"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <span className="text-red-500 text-xs">
                  {errors.patientName}
                </span>
              </div>

              {/* email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <span className="text-red-500 text-xs">{errors.email}</span>
              </div>

              {/* Phone Number */}
              <div>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <span className="text-red-500 text-xs">
                  {errors.phoneNumber}
                </span>
              </div>

              {/* Doctor Name */}
              <div>
                <input
                  type="text"
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleChange}
                  placeholder="Doctor Name"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <span className="text-red-500 text-xs">
                  {errors.doctorName}
                </span>
              </div>

              <div className="flex gap-3">
                <div className="w-1/2 flex flex-col">
                  <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <span className="text-red-500 text-xs">
                    {errors.appointmentDate}
                  </span>
                </div>

                <div className="w-1/2 flex flex-col">
                  <input
                    type="time"
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleChange}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <span className="text-red-500 text-xs">
                    {errors.appointmentTime}
                  </span>
                </div>
              </div>

              {/* Notes */}
              <div>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Notes"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <span className="text-red-500 text-xs">
                  {errors.patientName}
                </span>
              </div>

              {/* Image */}
              <input
                type="file"
                name="patientImage"
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddAppointmentFrom;
