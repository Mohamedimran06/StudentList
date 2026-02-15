import React, { useContext } from "react";
import { StudentContext } from "./StudentContext";

const FavouriteStudents = () => {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Favourite Students</h2>
      {favourites.length === 0 ? (
        <p className="text-gray-600">No favourite students added yet.</p>
      ) : (
        <ul>
          {favourites.map((student) => (
            <li key={student.id} className="flex justify-between items-center border-b py-2">
              <span>
                <strong>{student.name}</strong> (Roll: {student.roll})
              </span>
              <button
                onClick={() => removeFavourite(student.id)}
                className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-700"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FavouriteStudents;