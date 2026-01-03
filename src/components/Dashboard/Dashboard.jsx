import { useState } from "react";
import EmployeeForm from "../EmployeeForm/EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import SummaryCards from "./SummaryCards";
import employeesData from "../../data/mockEmployees";

const Dashboard = () => {
  const [employees, setEmployees] = useState(employeesData);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const saveEmployee = (emp) => {
    setEmployees((prev) =>
      prev.some((e) => e.id === emp.id)
        ? prev.map((e) => (e.id === emp.id ? emp : e))
        : [...prev, emp]
    );
  };

  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) &&
      (genderFilter ? e.gender === genderFilter : true) &&
      (statusFilter
        ? e.active === (statusFilter === "active")
        : true)
  );

  return (
    <div className="dashboard">
      <h2>Employee Dashboard</h2>

      {/* SUMMARY CARDS */}
      <div className="summary">
        <SummaryCards employees={employees} />
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <button
          onClick={() => {
            setEditData(null);
            setShowForm(true);
          }}
        >
          Add Employee
        </button>

        <input
          placeholder="Search by name"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setGenderFilter(e.target.value)}>
          <option value="">All Genders</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button className="secondary" onClick={() => window.print()}>
          Print
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <EmployeeForm
          onSave={saveEmployee}
          onClose={() => setShowForm(false)}
          editData={editData}
        />
      )}

      {/* TABLE */}
      <EmployeeTable
        employees={filteredEmployees}
        setEmployees={setEmployees}
        onEdit={(emp) => {
          setEditData(emp);
          setShowForm(true);
        }}
      />
    </div>
  );
};

export default Dashboard;
