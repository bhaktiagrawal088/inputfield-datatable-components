import { useState } from 'react';
import { InputField } from './components/InputField/InputField';
import { DataTable, Column } from './components/DataTable/DataTable';
import './App.css';

type User = {
  name: string;
  email: string;
  age: number;
};

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

const data: User[] = [
  { name: 'Bhakti Agrawal', email: 'bhakti@example.com', age: 25 },
  { name: 'Sakshi Mehra', email: 'sakshi@example.com', age: 30 },
  { name: 'Prabhat', email: 'prabhat@example.com', age: 22 },
];

function App() {
  const [inputValue, setInputValue] = useState('');
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  return (
    <div className="app-container">
      <h1>React Component Demo</h1>

      <section>
        <h2>InputField Demo</h2>
        <InputField
          label="Your Name"
          placeholder="Enter your name"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          helperText="Type your name above"
          variant="outlined"
          size="md"
        />
      </section>

      <section>
        <h2>DataTable Demo</h2>
        <DataTable<User>
          data={data}
          columns={columns}
          selectable
          onRowSelect={setSelectedRows}
        />
        <div>
          <strong>Selected rows:</strong> {selectedRows.map(u => u.name).join(', ') || 'None'}
        </div>
      </section>
    </div>
  );
}

export default App;