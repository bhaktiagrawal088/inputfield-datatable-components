import  { useState } from "react";
import { DataTable, type Column } from "../components/DataTable/DataTable";

type User = {
  name: string;
  email: string;
  age: number;

  address: string;
};

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const data: User[] = [
  { name: "Bhakti Agrawal", email: "bhakti@example.com", age: 25, address: "123 Main St" },
  { name: "Sakshi Mehra", email: "sakshi@example.com", age: 30, address: "456 Elm St" },
  { name: "Prabhat", email: "prabhat@example.com", age: 22, address: "789 Oak St" },
];

export default {
  title: "Components/DataTable",
  component: DataTable,
};

export const Default = () => (
  <DataTable<User> data={data} columns={columns} />
);

export const Loading = () => (
  <DataTable<User> data={[]} columns={columns} loading />
);

export const Empty = () => (
  <DataTable<User> data={[]} columns={columns} />
);

export const Selectable = () => {
  const [selected, setSelected] = useState<User[]>([]);
  return (
    <>
    <DataTable<User>
      data={data}
      columns={columns}
      selectable
      onRowSelect={setSelected}
    />
    <div>Selected rows: {selected.length}</div>
    </>
  );
};