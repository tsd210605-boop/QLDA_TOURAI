// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Khởi chạy ứng dụng Spring Boot của auth-service.
package tourism_app.auth_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AuthServiceApplication
{
	public static void main(String[] args)
    {
		SpringApplication.run(AuthServiceApplication.class, args);
	}
}
