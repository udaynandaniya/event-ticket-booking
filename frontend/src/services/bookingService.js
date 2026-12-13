
import API from "../api/axios";

export const createBooking = async (eventId, tickets) => {
  const response = await API.post(`/events/${eventId}/book`, {
    tickets,
  });
  return response.data;
};

export const getMyBookings = async () => {
  const response = await API.get("/bookings/me");
  return response.data;
};

export const getAllBookings = async () => {
  const response = await API.get("/bookings");
  return response.data;
};

export const cancelBooking = async (id) => {
  const response = await API.post(`/bookings/${id}/cancel`);
  return response.data;
};
