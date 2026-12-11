
# Stage 1: Build the React application
FROM node:22-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with network retry settings
RUN npm ci --fetch-retries=5 --fetch-timeout=300000

# Copy React source code
COPY . .

# Backend API URL
ARG VITE_API_URL

# Socket.IO server URL
ARG VITE_SOCKET_URL

ENV VITE_API_URL=$VITE_API_URL
ENV VITE_SOCKET_URL=$VITE_SOCKET_URL

# Build React application
RUN npm run build


# Stage 2: Serve frontend using Nginx
FROM nginxinc/nginx-unprivileged:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html

EXPOSE 8080
