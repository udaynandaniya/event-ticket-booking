// // Save as: src/services/adminService.js
// //
// // IMPORTANT: change this import to match the axios instance your
// // eventService.js already uses (the one with baseURL "/api" or
// // "http://localhost:5000/api" and the auth token interceptor).

// import API from "../api/axios";

// // Save as: src/services/adminService.js
// //
// // IMPORTANT: change this import to match the axios instance your
// // eventService.js already uses (the one with baseURL "/api" or
// // "http://localhost:5000/api" and the auth token interceptor).

// export const adminGetEvents = async () => (await API.get("/events")).data;

// export const adminCreateEvent = async (payload) =>
//   (await API.post("/events", payload)).data;

// export const adminUpdateEvent = async (id, payload) =>
//   (await API.put(`/events/${id}`, payload)).data;

// // DELETE requests send the reason in the request body
// export const adminDeleteEvent = async (id, reason) =>
//   (await API.delete(`/events/${id}`, { data: { reason } })).data;

// export const adminAddSeats = async (id, seats) =>
//   (await API.post(`/events/${id}/add-seats`, { seats })).data;

// export const adminGetEventBookings = async (id) =>
//   (await API.get(`/events/${id}/bookings`)).data;

// export const adminGetAllBookings = async () => (await API.get("/bookings")).data;

// export const errorMessage = (err, fallback = "Something went wrong") =>
//   err?.response?.data?.message || fallback;


// Save as: src/services/adminService.js
//
// Same axios instance your bookingService.js uses
import api from "../api/axios";

export const adminGetEvents = async () => (await api.get("/events")).data;

export const adminCreateEvent = async (payload) =>
  (await api.post("/events", payload)).data;

export const adminUpdateEvent = async (id, payload) =>
  (await api.put(`/events/${id}`, payload)).data;

// DELETE requests send the reason in the request body
export const adminDeleteEvent = async (id, reason) =>
  (await api.delete(`/events/${id}`, { data: { reason } })).data;

export const adminAddSeats = async (id, seats) =>
  (await api.post(`/events/${id}/add-seats`, { seats })).data;

export const adminGetEventBookings = async (id) =>
  (await api.get(`/events/${id}/bookings`)).data;

export const adminGetAllBookings = async () => (await api.get("/bookings")).data;

export const errorMessage = (err, fallback = "Something went wrong") =>
  err?.response?.data?.message || fallback;