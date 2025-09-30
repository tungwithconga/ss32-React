import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { clearAutoFill } from "../redux/authSlice";

const Login: React.FC = () => {
  const autoFill = useSelector((state: RootState) => state.auth.autoFill);
  const dispatch = useDispatch<AppDispatch>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (autoFill) {
      setEmail(autoFill.email);
      setPassword(autoFill.password);
      dispatch(clearAutoFill());
    }
  }, [autoFill, dispatch]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Đăng nhập với:\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleLogin}
        className="border p-6 rounded shadow-md w-80 text-center"
      >
        <h2 className="text-xl font-semibold mb-4">Đăng nhập</h2>
        <input
          type="email"
          placeholder="Nhập email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />
        <input
          type="password"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded w-full"
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
