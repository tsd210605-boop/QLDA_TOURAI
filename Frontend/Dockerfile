# Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
# Ngày ghi nhận trong Git: 24/10/2026
# Mô tả: Đóng gói Frontend thành image Docker.
FROM node:20 AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG REACT_APP_API_URL=/backend
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

FROM nginx:stable-alpine

COPY --from=build /app/build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]