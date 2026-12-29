# RAAD Website — Production Static Container for Coolify (Hostinger VPS)
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
ARG VITE_CONTACT_ENDPOINT=""
ARG VITE_APP_URL="https://app.raadsystems.tech"
ENV VITE_CONTACT_ENDPOINT=$VITE_CONTACT_ENDPOINT \
    VITE_APP_URL=$VITE_APP_URL

RUN npm run build

FROM nginx:1.27-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
# A broken config must stop the build, not the live site.
RUN nginx -t
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=10s \
  CMD wget --quiet --spider http://127.0.0.1/ || exit 1
