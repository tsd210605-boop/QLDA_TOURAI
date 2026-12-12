// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Khai báo giao diện làm việc với cổng thanh toán.
package tourism_app.booking_service.service.payment;

import tourism_app.booking_service.model.Booking;

import java.math.BigDecimal;
import java.util.Map;

public interface PaymentGateway {
    String getGatewayName();

    PaymentInitResponse createPaymentUrl(Booking booking, BigDecimal amount, String ipAddress, String returnUrl);

    PaymentCallbackResult processCallback(Map<String, String> params);
}
