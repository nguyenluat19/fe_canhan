# ====================================
# Giai đoạn 1: BUILD (Xây dựng ứng dụng)
# ====================================
FROM node:lts-alpine as builder

# 1. Khai báo Build Argument cho API URL
ARG VITE_API_URL 

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --prefer-offline --no-progress
COPY . .

# 2. Tạo tệp .env tạm thời để Vite nhận biến trong lúc build
RUN echo "VITE_API_URL=$VITE_API_URL" > .env 

RUN npm run build 

# ====================================
# Giai đoạn 2: FINAL (Phục vụ ứng dụng)
# ====================================
FROM nginx:stable-alpine as final

# 1. Sao chép cấu hình Nginx tùy chỉnh
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

# 2. Xóa tệp mặc định của Nginx
RUN rm -rf /usr/share/nginx/html/*

# 3. Sao chép các tệp tĩnh đã được build (từ thư mục 'dist' của Vite)
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]