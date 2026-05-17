import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useEffect } from "react";
import { connectSocket, disconnectSocket, getSocket } from "../hooks/socket";
import { useDispatch } from "react-redux";
import { appointmentApi } from "../features/apis/appointmentApi";

const PrivateRoute = () => {
  const { isLoading, isAuthenticated } = useAuth();

  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated) {
      const socket = connectSocket();

      socket.on("connect", () => {
        console.log("Socket connected:", socket.id);
      });

      socket.on("newAppointment", (data) => {
        console.log("Live Appointment:", data);
        dispatch(appointmentApi.util.invalidateTags(["Appointment"]));
      });

      socket.on("appointmentDeleted", (data) => {
        console.log("Live Delete :", data);
        dispatch(appointmentApi.util.invalidateTags(["Appointment"]));
      });

      socket.on("summaryUpdated", (data) => {
        console.log("Live Summary :", data);
        dispatch(appointmentApi.util.invalidateTags(["Appointment"]));
      });
    } else {
      disconnectSocket();
    }

    return () => {
      const socket = getSocket();
      if (socket) {
        socket.off("newAppointment");
      }
    };
  }, [isAuthenticated]);

  if (isLoading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
