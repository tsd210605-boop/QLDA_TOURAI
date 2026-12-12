// Người thực hiện (theo Git, người đưa tệp vào kho): The Fool
// Ngày ghi nhận trong Git: 18/11/2026
// Mô tả: Hiển thị thương hiệu TravelBook.
import React from "react";
import { Link } from "react-router-dom";
import "./brand.css";

const Brand = ({ light = false }) => (
  <Link to="/" className={light ? "tourism-brand tourism-brand--light" : "tourism-brand"} aria-label="Tourism - Trang chủ">Tourism</Link>
);

export default Brand;
