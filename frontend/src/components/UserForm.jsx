import React, { useState, useContext } from "react";
import { createUser, updateUser } from "../api/api";
import { GlobalContext } from "../context/GlobalState";

const UserForm = () => {
    const { loadData } = useContext(GlobalContext);
    const [form, setForm] = useState({ username: "", age: "", hobbies: "" });
    const [editId, setEditId] = useState("");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formatted = {
            username: form.username,
            age: Number(form.age),
            hobbies: form.hobbies.split(",").map((h) => h.trim()),
        };

        if (editId) await updateUser(editId, formatted);
        else await createUser(formatted);

        await loadData();
        setForm({ username: "", age: "", hobbies: "" });
        setEditId("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
            <input
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                required
            />
            <input
                name="age"
                type="number"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                required
            />
            <input
                name="hobbies"
                placeholder="Hobbies (comma separated)"
                value={form.hobbies}
                onChange={handleChange}
                required
            />
            <button type="submit">{editId ? "Update" : "Create"} User</button>
        </form>
    );
};

export default UserForm;
