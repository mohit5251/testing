import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const appointmentApi = createApi({
  reducerPath: "appointmentApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/appointment",
    credentials: "include",
  }),

  tagTypes: ["Appointment"],

  endpoints: (builder) => ({
    addAppointment: builder.mutation({
      query: (data) => ({
        url: "/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Appointment"],
    }),

    getAppointments: builder.query({
      query: () => ({
        url: "/",
        method: "GET",
      }),
      providesTags: ["Appointment"],
    }),

    deleteAppointment: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Appointment"],
    }),
  }),
});

export const {
  useAddAppointmentMutation,
  useGetAppointmentsQuery,
  useDeleteAppointmentMutation,
} = appointmentApi;
