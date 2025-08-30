import { useState } from "react";
import { InputField } from "../components/InputField/InputField";

export default {
  title: "Components/InputField",
  component: InputField,
};

export const Default = () => {
  const [value, setValue] = useState("");
  return (
    <InputField
      label="Name"
      placeholder="Enter your name"
      value={value}
      onChange={e => setValue(e.target.value)}
      helperText="This is a helper text"
      variant="filled"
      size="md"
    />
  );
};

export const Invalid = () => (
  <InputField
    label="Email"
    placeholder="Enter your email"
    invalid
    errorMessage="Invalid email address"
    variant="outlined"
    size="md"
  />
);

export const Disabled = () => (
  <InputField
    label="Username"
    placeholder="Disabled input"
    disabled
    variant="ghost"
    size="md"
  />
);

export const Loading = () => (
  <InputField
    label="Loading"
    placeholder="Loading..."
    variant="filled"
    size="md"
    disabled
    helperText="Loading state"
  />
);