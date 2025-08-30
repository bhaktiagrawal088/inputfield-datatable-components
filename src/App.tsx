import { useState } from "react";
import { InputField } from "./components/InputField/InputField";
import { DataTable, Column } from "./components/DataTable/DataTable";
import "./App.css";

type User = {
  name: string;
  email: string;
  age: number;
};

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const data: User[] = [
  { name: "Bhakti Agrawal", email: "bhakti@example.com", age: 25 },
  { name: "Sakshi Mehra", email: "sakshi@example.com", age: 30 },
  { name: "Prabhat", email: "prabhat@example.com", age: 22 },
];

function App() {
  const [inputValue, setInputValue] = useState("");
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  return (
    <div className="app-container min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-8">
      <h1 className="text-4xl font-bold text-indigo-700 mb-8 animate-fadeIn">
        🌟 React Component Demo
      </h1>

      {/* InputField Section */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-8 transform transition duration-300 hover:scale-[1.02] hover:shadow-xl">
        <h2 className="text-2xl font-semibold text-purple-600 mb-4">
          InputField Demo
        </h2>
        <InputField
          label="Your Name"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          helperText="Type your name above"
          variant="outlined"
          size="md"
        />
      </section>

      {/* DataTable Section */}
      <section className="bg-white shadow-md rounded-2xl p-6 transform transition duration-300 hover:scale-[1.02] hover:shadow-xl">
        <h2 className="text-2xl font-semibold text-purple-600 mb-4">
          DataTable Demo
        </h2>
        <DataTable<User>
          data={data}
          columns={columns}
          selectable
          onRowSelect={setSelectedRows}
        />
        <div className="mt-4 text-gray-700 animate-fadeIn">
          <strong className="text-indigo-700">Selected rows:</strong>{" "}
          {selectedRows.map((u) => u.name).join(", ") || "None"}
        </div>
      </section>
    </div>
  );
}

export default App;
