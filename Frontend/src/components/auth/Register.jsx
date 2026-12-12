// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Hiển thị biểu mẫu đăng ký tài khoản.
import { translateError } from "../../utils/locale";
import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { register } from "../../api/authApi";
import { saveSession } from "../../utils/auth";
import "./auth.css";

const Register = () => {
  const history = useHistory();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await register(form);
      saveSession(data);
      history.push("/bookings");
    } catch (err) {
      setError(translateError(err.message) || "Đăng ký thất bại");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Tạo tài khoản</h2>
        {error && <p className="auth-error">{error}</p>}
        <label>
          Họ tên
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label>
          Số điện thoại
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </label>
        <label>
          Mật khẩu
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </label>
        <button type="submit">Đăng ký</button>
        <p>
          Bạn đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
