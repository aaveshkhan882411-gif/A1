# Stage 1: Build the SPA application assets
FROM node:20-alpine AS builder
WORKDIR /app

# Copy lock configurations
COPY package*.json ./
RUN npm ci

# Copy the rest of the application files
COPY . .
RUN npm run build

# Stage 2: Serve compiled assets using Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

# Custom nginx config to support Single Page Application routing redirects
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
