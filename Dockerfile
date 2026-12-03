FROM node AS build

WORKDIR /app

COPY . .
RUN npm run build

FROM nginx:alpine

# Port 3000, same as the previous (React Router) container.
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 3000
