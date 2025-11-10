import React, { useContext } from "react";
import ReactFlow, { MiniMap, Controls } from "react-flow-renderer";
import { GlobalContext } from "../context/GlobalState";

const Graph = () => {
    const { nodes, edges, loading } = useContext(GlobalContext);
    if (loading) return <div>Loading Graph...</div>;

    const flowNodes = nodes.map((node) => ({
        id: node.id,
        data: { label: `${node.data.username} (${node.data.age})` },
        position: { x: Math.random() * 400, y: Math.random() * 400 },
    }));

    return (
        <div style={{ height: 500, border: "1px solid #ddd", marginTop: 20 }}>
            <ReactFlow nodes={flowNodes} edges={edges} fitView>
                <MiniMap />
                <Controls />
            </ReactFlow>
        </div>
    );
};

export default Graph;
