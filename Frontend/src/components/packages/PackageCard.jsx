// Người thực hiện (theo phân công): Phạm Đức Vượng
// Thời gian theo kế hoạch: 28/10/2026 – 04/11/2026
// Mô tả: Hiển thị thông tin tóm tắt của tour trên catalog và danh sách tour liên quan.

import { categoryLabel, formatDuration, formatPrice } from "../../utils/locale";
import React from "react";
import { useHistory } from "react-router-dom";

/** Dựng thẻ dữ liệu của một tour với thông tin chính để khách chọn xem. */
const PackageCard = ({ pkg }) => {
    const history = useHistory();

    /** Điều hướng tới trang chi tiết của tour theo packageId. */
    const handleCardClick = () => {
        history.push(`/packages/${pkg.packageId}`);
    };

    return (
        <div className="package-card" onClick={handleCardClick}>
            <div className="package-card-img-wrap">
                <img src={pkg.imageUrl} alt={pkg.title} className="package-img" />
                {pkg.category && <span className="package-category-chip">{categoryLabel(pkg.category)}</span>}
            </div>

            <div className="package-card-content">
                <h3 className="package-title" title={pkg.title}>{pkg.title}</h3>

                <div className="package-meta-row">
                    <span className="package-meta-item">
                        <i className="fa-regular fa-clock"></i> {formatDuration(pkg.duration || "Chưa cập nhật")}
                    </span>
                    <span className="package-meta-item">
                        <i className="fa-solid fa-users"></i> Tối đa {pkg.peopleCount} khách
                    </span>
                </div>

                <p className="package-destination-row">
                    <i className="fa-solid fa-location-dot"></i> {pkg.mainDestinations}
                </p>

                <div className="package-card-footer">
                    <div className="package-price-box">
                        <span className="price-prefix">Giá từ</span>
                        <strong className="price-val">{formatPrice(pkg.price)}</strong>
                    </div>

                    <button
                        className="see-more-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleCardClick();
                        }}
                    >
                        Chi tiết <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PackageCard;

