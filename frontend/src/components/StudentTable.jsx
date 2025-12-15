import { deleteStudent } from "../services/studentService";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const StudentTable = ({ students, onDeleteLocal }) => {

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This student will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    await deleteStudent(id);

    // 🔥 UI update + feedback
    onDeleteLocal(id);
    toast.success("Student deleted successfully");
  };

  return (
    <div className="mt-10 flex justify-center">
  <div className="w-full">
    <h2 className="text-xl font-semibold mb-4 text-gray-700 text-center">
      Students List
    </h2>

    <div className="overflow-x-auto rounded-2xl shadow-xl">
      <table className="w-full   border border-gray-200">
        <thead className="bg-indigo-600 text-white text-sm uppercase">
          <tr>
            <th className="py-4 px-6 text-left">ID</th>
            <th className="py-4 px-6 text-left">Name</th>
            <th className="py-4 px-6 text-left">Email</th>
            <th className="py-4 px-6 text-left">Course</th>
            <th className="py-4 px-6 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-8 text-gray-500">
                No students found
              </td>
            </tr>
          ) : (
            students.map((s, index) => (
              <tr
                key={s.id}
                className={`${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-indigo-50 transition`}
              >
                <td className="py-4 px-6">{s.id}</td>
                <td className="py-4 px-6 font-medium">{s.name}</td>
                <td className="py-4 px-6">{s.email}</td>
                <td className="py-4 px-6">{s.course}</td>
                <td className="py-4 px-6 text-center">
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
</div>
 );
};


export default StudentTable;
