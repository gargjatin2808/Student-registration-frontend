import { useState } from "react";
import { registerStudent } from "../services/studentService";
import { toast } from "react-toastify";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNo: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerStudent(form);
      toast.success(res.data.message);
      setForm({ name: "", email: "", rollNo: "" });
    } catch {
      toast.error("Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input name="rollNo" onChange={handleChange} placeholder="Roll No" />
      <button>Register</button>
    </form>
  );
}

export default Register;
