import React from "react";
import { useParams } from "react-router-dom";

function Student() {
  const { id } = useParams();

  return (
    <div>
      <h1>Student Details</h1>
      <h2>Student ID: {id}</h2>
    </div>
  );
}

export default Student;