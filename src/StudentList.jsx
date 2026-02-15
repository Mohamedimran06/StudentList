import React, { useContext } from "react";
import { StudentContext } from "./StudentContext";

const students = [
  { id: 1, name: "Alice Johnson", roll: "101" },
  { id: 2, name: "Bob Smith", roll: "102" },
  { id: 3, name: "Charlie Brown", roll: "103" },
  { id: 4, name: "Diana Prince", roll: "104" }
];

const StudentList = () => {
  const { addFavourite, favourites } = useContext(StudentContext);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id} className="flex justify-between items-center border-b py-2">
            <span>
              <strong>{student.name}</strong> (Roll: {student.roll})
            </span>
            <button
              onClick={() => addFavourite(student)}
              disabled={favourites.some((s) => s.id === student.id)}
              className={`px-3 py-1 rounded text-white ${
                favourites.some((s) => s.id === student.id)
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-700"
              }`}
            >
              {favourites.some((s) => s.id === student.id)
                ? "Already in Favourites"
                : "Add to Favourite"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;