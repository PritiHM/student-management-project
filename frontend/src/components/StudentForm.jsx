import { useState } from "react";
import { addStudent } from "../services/studentService";
import toast from "react-hot-toast";

const StudentForm = ({ onAddLocal }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const savedStudent = await addStudent(student); // 🔥 backend response
    toast.success("Student added successfully");

    onAddLocal(savedStudent); // 🔥 UI instant update

    setStudent({ name: "", email: "", course: "" });
  };

  return (
   <div className="flex justify-center mb-12">
  <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-md">
    <h2 className="text-2xl font-semibold text-center text-gray-700 mb-8">
      ➕ Add Student
    </h2>

    <form className="flex flex-col space-y-6" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Enter student name"
        value={student.name}
        onChange={handleChange}
className="w-full !px-6 !py-5 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Enter email address"
        value={student.email}
        onChange={handleChange}
className="w-full !px-6 !py-5 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
        required
      />

      <input
        name="course"
        placeholder="Enter course"
        value={student.course}
        onChange={handleChange}
className="w-full !px-6 !py-5 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
        required
      />

      <button
        type="submit"
        className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold transition"
      >
        Add Student
      </button>
    </form>
  </div>
</div>

  );
};

export default StudentForm;
