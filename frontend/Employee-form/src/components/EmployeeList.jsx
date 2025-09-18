import React from "react";

function EmployeeList({ employees }) {
  return (
    <div>
      <h2>Employee List</h2>
      {employees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        <ul>
          {employees.map((emp) => (
            <li key={emp._id}>
              <strong>{emp.name}</strong> - {emp.email} - {emp.position} - $
              {emp.salary}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeList;
