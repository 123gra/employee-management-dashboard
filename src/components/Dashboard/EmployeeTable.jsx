const EmployeeTable = ({ employees, setEmployees, onEdit }) => {
  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    }
  };

  if (employees.length === 0) {
    return <p className="empty">No employees found</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Gender</th>
          <th>DOB</th>
          <th>State</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.image && <img src={emp.image} width="40" alt="" />}</td>
            <td>{emp.name}</td>
            <td>{emp.gender}</td>
            <td>{emp.dob}</td>
            <td>{emp.state}</td>
            <td>{emp.active ? "Active" : "Inactive"}</td>
            <td>
              <button className="secondary" onClick={() => onEdit(emp)}>
                Edit
              </button>{" "}
              <button
                className="danger"
                onClick={() => deleteEmployee(emp.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
