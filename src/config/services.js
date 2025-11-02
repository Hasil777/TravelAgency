import axios from 'axios';

const API_URL = 'https://hasil888.pythonanywhere.com';

export const createBooking = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/booking/create/`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
