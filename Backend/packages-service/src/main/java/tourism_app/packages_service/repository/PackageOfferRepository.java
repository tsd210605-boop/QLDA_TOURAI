// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Cung cấp thao tác JPA trên bảng package_offers.

package tourism_app.packages_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tourism_app.packages_service.model.PackageOffer;

import java.util.List;

@Repository
public interface PackageOfferRepository extends JpaRepository<PackageOffer, Long> {
    // Get all current offers
    /** Đọc toàn bộ ưu đãi để cung cấp cho danh sách công khai. */
    List<PackageOffer> findAll();
}
