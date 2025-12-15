import { useEffect, useState } from "react";
import { getStudents } from "./services/studentService";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { Toaster } from "react-hot-toast";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔥 ADD – local state update
  const handleAddLocal = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  // 🔥 DELETE – local state update
  const handleDeleteLocal = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-start px-4 py-12"
      style={{ backgroundImage: "url('/bgimg.jpg')" }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      <Toaster position="top-right" />

      <div className="relative w-full max-w-6xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10">
        <h1 className="text-4xl font-extrabold text-center text-indigo-600 mb-8">
          🎓 Student Management System
        </h1>

        <input
          type="text"
          placeholder="🔍 Search by name or email..."
className="block mx-auto w-1/2 mb-10 px-6 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <StudentForm onAddLocal={handleAddLocal} />

        <StudentTable
          students={filteredStudents}
          onDeleteLocal={handleDeleteLocal}
        />
      </div>
    </div>
  );
}

export default App;
