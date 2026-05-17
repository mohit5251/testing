import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useLoginMutation } from "../features/apis/userApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [login, { isLoading }] = useLoginMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [input, setInput] = useState({
    identifier: "", // username OR email
    password: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!input.identifier.trim()) {
      newErrors.identifier = "Username or Email is required";
    }

    if (!input.password) {
      newErrors.password = "Password is required";
    } else if (input.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    return newErrors;
  };

  // Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      const response = await login(input).unwrap();

      console.log(response);
      toast.success(response?.message || "Login successful");

      navigate("/", { replace: true });
    } catch (error) {
      console.log(error);
      toast.error(error?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Login to your account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username / Email */}
          <div>
            <label className="text-sm font-medium">Username or Email</label>
            <input
              type="text"
              name="identifier"
              value={input.identifier}
              onChange={handleChange}
              placeholder="Enter username or email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <span className="text-red-500 text-sm">{errors.identifier}</span>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={input.password}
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

          {/* Button */}
          <button
            disabled={isLoading}
            type="submit"
            className={`${
              isLoading ? "opacity-55 cursor-not-allowed" : "cursor-pointer"
            } w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition`}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-black font-medium cursor-pointer"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
