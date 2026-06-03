import axios from 'axios';

const BASE_URL = 'https://65b36193770d43aba479a2f2.mockapi.io/users';

export const getContacts = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const getContactById = async (contactId) => {
  const res = await axios.get(`${BASE_URL}/${contactId}`);
  return res.data;
};

export const deleteContact = async (contactId) => {
  const res = await axios.delete(`${BASE_URL}/${contactId}`);
  return res.data;
};

export const createContact = async (data) => {
  const res = await axios.post(BASE_URL, data);
  return res.data;
};