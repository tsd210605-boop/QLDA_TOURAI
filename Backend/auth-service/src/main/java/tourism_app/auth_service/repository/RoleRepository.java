// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Truy cập và lưu dữ liệu vai trò.
package tourism_app.auth_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tourism_app.auth_service.model.Role;
import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(String name);
}
