import React from "react";
import { GlobalProvider } from "./context/GlobalState";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Graph from "./components/Graph";

const App = () => {
  return (
    <GlobalProvider>
      <div style={{ padding: 20 }}>
        <h1>Social Graph MVP</h1>
        <UserForm />
        <UserList />
        <Graph />
      </div>
    </GlobalProvider>
  );
};

export default App;
