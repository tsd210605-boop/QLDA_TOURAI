# Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
# Ngày ghi nhận trong Git: 24/10/2026
# Mô tả: Đóng gói destination-service thành image Docker.
FROM maven:3.9.8-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN --mount=type=cache,target=/root/.m2 mvn -B package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
