import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRegisterMutation } from "../features/apis/userApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [register, { isLoading }] = useRegisterMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [input, setInput] = useState({
    userName: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "",
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!input.userName.trim()) {
      newErrors.userName = "Username is required";
    } else if (input.userName.length < 3) {
      newErrors.userName = "Minimum 3 characters";
    }

    if (!input.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(input.email)) {
      newErrors.email = "Invalid email";
    }

    if (!input.password) {
      newErrors.password = "Password is required";
    } else if (input.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    if (!input.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (input.phoneNumber.length !== 10) {
      newErrors.phoneNumber = "Must be 10 digits";
    }

    if (!input.role) {
      newErrors.role = "Role is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber" && isNaN(value)) {
      return;
    }
    setInput({ ...input, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      const response = await register(input).unwrap();
      console.log(response);
      toast.success(response?.message);
      navigate("/", { replace: true });
    } catch (error) {
      console.log(error);
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="text-sm font-medium">Username</label>
            <input
              type="text"
              name="userName"
              value={input?.userName}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <span className="text-red-500 text-sm">{errors.userName}</span>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={input?.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <span className="text-red-500 text-sm">{errors.email}</span>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={input?.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black pr-10"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <span className="text-red-500 text-sm">{errors.password}</span>
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-sm font-medium">Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              inputMode="numeric"
              value={input?.phoneNumber}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <span className="text-red-500 text-sm">{errors.phoneNumber}</span>
          </div>

          {/* Role */}
          <div>
            <label className="text-sm font-medium">Role</label>
            <select
              name="role"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 border rounded-lg"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
            </select>
            <span className="text-red-500 text-sm">{errors.role}</span>
          </div>

          {/* Button */}
          <button
            disabled={isLoading}
            type="submit"
            className={`${isLoading ? "opacity-55 cursor-not-allowed" : "cursor-pointer"} w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition`}
          >
            {isLoading ? "Registering User..." : "Register"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <span className="text-black font-medium cursor-pointer">Login</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
