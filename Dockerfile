FROM node:14.15.5 as build

WORKDIR /graduate-frontend

RUN npm install -g gatsby-cli

COPY package.json /graduate-frontend
RUN npm install --silent
COPY . /graduate-frontend
RUN npm test
RUN gatsby build

# prepare nginx
FROM nginx:1.19.8-alpine
COPY --from=build /graduate-frontend/public /var/www
COPY ./nginx.conf /etc/nginx/nginx.conf

EXPOSE 80   

ENTRYPOINT ["nginx","-g","daemon off;"]
