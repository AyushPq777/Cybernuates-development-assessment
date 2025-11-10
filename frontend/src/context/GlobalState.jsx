import { createContext, useState, useEffect } from "react";
import { fetchGraph, fetchUsers } from "../api/api";

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        setLoading(true);
        const graphData = await fetchGraph();
        const userData = await fetchUsers();

        setNodes(
            graphData.nodes.map((n) => ({
                ...n,
                data: { ...userData.find((u) => u._id === n.id) },
            }))
        );

        setEdges(
            graphData.links.map((l) => ({
                id: `${l.source}-${l.target}`,
                source: l.source,
                target: l.target,
            }))
        );

        setUsers(userData);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <GlobalContext.Provider
            value={{ nodes, edges, users, setUsers, loadData, loading }}
        >
            {children}
        </GlobalContext.Provider>
    );
};
