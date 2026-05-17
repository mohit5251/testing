import { useState } from "react";

import AddAppointmentFrom from "../components/AddAppointmentFrom";
import AppointmentCard from "../components/AppointmentCard";
import { useGetAppointmentsQuery } from "../features/apis/appointmentApi";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data, isLoading } = useGetAppointmentsQuery();

  const appointments = data?.data?.appointments || [];
  const totalAppointments = data?.data?.totalAppointments || 0;

  const filteredAppointments = appointments.filter((appt) => {
    const searchTerm = search.toLowerCase();

    return (
      appt.patientName?.toLowerCase().includes(searchTerm) ||
      appt.doctorName?.toLowerCase().includes(searchTerm) ||
      appt.email?.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <>
      <div className="p-6 min-h-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold">Appointment Booking System</h1>

          <button
            onClick={() => setOpen(true)}
            className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer"
          >
            + Add Appointment
          </button>
        </div>

        {/* Stats + Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          {/* Total */}
          <div className="text-lg font-medium">
            Total Appointments:{" "}
            <span className="font-semibold">{totalAppointments}</span>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search by name, email, doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-80 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="text-center mt-10">Loading...</div>
        ) : filteredAppointments.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            No appointments found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAppointments.map((appt) => (
              <AppointmentCard key={appt._id} appt={appt} />
            ))}
          </div>
        )}
      </div>

      <AddAppointmentFrom open={open} setOpen={setOpen} />
    </>
  );
};

export default Home;
