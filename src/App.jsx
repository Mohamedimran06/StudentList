import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { StudentProvider } from "./StudentContext";
import StudentList from "./StudentList";
import FavouriteStudents from "./FavouriteStudents";

function App() {
  return (
    <StudentProvider>
      <Router>
        <nav className="flex gap-6 bg-blue-600 text-white p-4">
          <Link to="/" className="hover:underline">Student List</Link>
          <Link to="/favourites" className="hover:underline">Favourite Students</Link>
        </nav>
        <div className="p-6">
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/favourites" element={<FavouriteStudents />} />
          </Routes>
        </div>
      </Router>
    </StudentProvider>
  );
}

export default App;