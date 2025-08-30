import { render, screen } from "@testing-library/react";
import { DataTable, type Column } from "../components/DataTable/DataTable";

type User = { name: string; email: string; age: number };

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const data: User[] = [
  { name: "Bhakti Agrawal", email: "bhakti@example.com", age: 25 },
  { name: "Sakshi Mehra", email: "sakshi@example.com", age: 30 },
];

describe("DataTable", () => {
  it("renders table headers", () => {
    render(<DataTable<User> data={data} columns={columns} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Age")).toBeInTheDocument();
  });

  it("renders table rows", () => {
    render(<DataTable<User> data={data} columns={columns} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    render(<DataTable<User> data={[]} columns={columns} loading />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    render(<DataTable<User> data={[]} columns={columns} />);
    expect(screen.getByText("No data available.")).toBeInTheDocument();
  });
});