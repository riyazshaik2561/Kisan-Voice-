FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY src /usr/share/nginx/html/src
COPY data /usr/share/nginx/html/data
COPY assets /usr/share/nginx/html/assets
COPY manifest.webmanifest /usr/share/nginx/html/manifest.webmanifest
EXPOSE 80
