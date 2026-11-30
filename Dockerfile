FROM nginxinc/nginx-unprivileged:1.30.6-alpine-slim@sha256:5d8bb9437d74a600ec5dbf90c035451c724dc33eac8d3a71078f6f8612c345f6

COPY <<'NGINX' /etc/nginx/conf.d/default.conf
server {
    listen 8080;
    root /srv/site;
}
NGINX

COPY . /srv/site/
