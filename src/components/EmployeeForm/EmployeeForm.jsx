import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";

const EmployeeForm = ({ onSave, onClose, editData }) => {
  const [form, setForm] = useState({
    id: "",
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    image: ""
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!form.name || !form.gender || !form.dob || !form.state) {
      alert("Please fill all fields");
      return;
    }

    onSave({
      ...form,
      id: form.id || uuid()
    });

    onClose();
  };

  return (
    <div className="form-box">
      <h3>{editData ? "Edit Employee" : "Add Employee"}</h3>

      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
      />

      <select
        name="gender"
        value={form.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        type="date"
        name="dob"
        value={form.dob}
        onChange={handleChange}
      />

      <select
        name="state"
        value={form.state}
        onChange={handleChange}
      >
        <option value="">Select State</option>
        <option>Telangana</option>
        <option>Karnataka</option>
        <option>Maharashtra</option>
      </select>

      <input type="file" onChange={handleImage} />

      {form.image && (
        <img src={form.image} alt="preview" width="70" />
      )}

      <label>
        Active{" "}
        <input
          type="checkbox"
          name="active"
          checked={form.active}
          onChange={handleChange}
        />
      </label>

      <br /><br />
      <button onClick={handleSubmit}>Save</button>
      <button className="secondary" onClick={onClose}>
        Cancel
      </button>
    </div>
  );
};

export default EmployeeForm;
