import React, { useEffect, useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { deleteUser, linkFriend, unlinkFriend } from "../api/api";

const UserList = () => {
    const { users, loadData } = useContext(GlobalContext);

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        await deleteUser(id);
        await loadData();
    };

    const handleLink = async (userId, friendId) => {
        await linkFriend(userId, friendId);
        await loadData();
    };

    const handleUnlink = async (userId, friendId) => {
        await unlinkFriend(userId, friendId);
        await loadData();
    };

    const currentUser = users[0];

    return (
        <div style={{ marginTop: 20 }}>
            <h2>All Users</h2>
            {users.map((u) => (
                <div key={u._id} style={{ border: "1px solid #ccc", margin: 8, padding: 10, borderRadius: 10 }}>
                    <h3>{u.username}</h3>
                    <p>Age: {u.age}</p>
                    <p>Hobbies: {u.hobbies.join(", ")}</p>
                    <p>Friends: {u.friends.length}</p>
                    <p>Popularity: {u.popularityScore}</p>

                    <button onClick={() => handleDelete(u._id)}>Delete</button>{" "}
                    {currentUser && currentUser._id !== u._id && (
                        <>
                            <button onClick={() => handleLink(currentUser._id, u._id)}>
                                Add Friend
                            </button>{" "}
                            <button onClick={() => handleUnlink(currentUser._id, u._id)}>
                                Remove Friend
                            </button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default UserList;
