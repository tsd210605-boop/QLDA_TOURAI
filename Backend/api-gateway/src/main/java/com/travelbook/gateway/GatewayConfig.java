// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Cấu hình xử lý yêu cầu tại API Gateway.
package com.travelbook.gateway;

import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {
    // CORS headers are managed by downstream microservices and deduplicated by Spring Cloud Gateway
}
