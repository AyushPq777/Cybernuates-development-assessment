import axios from 'axios';

const BASE_URI = "http://localhost:5000/api";

export const fetchGraph = async () => {
    const res = await axios.get(`${BASE_URI}/graph/graph`);
    return res.data;
};

export const fetchUsers = async () => {
    const res = await axios.get(`${BASE_URI}/users`);
    return res.data;
};

export const createUser = async (user) => {
    const res = await axios.post(`${BASE_URI}/users`, user);
    return res.data;
};

export const updateUser = async (id, user) => {
    const res = await axios.put(`${BASE_URI}/users/${id}`, user);
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await axios.delete(`${BASE_URI}/users/${id}`);
    return res.data;
};

export const linkFriend = async (userId, friendId) => {
    const res = await axios.post(`${BASE_URI}/users/${friendId}/link`, { userId });
    return res.data;
};

export const unlinkFriend = async (userId, friendId) => {
    const res = await axios.delete(`${BASE_URI}/users/${friendId}/unlink`, {
        data: { userId },
    });
    return res.data;
};
