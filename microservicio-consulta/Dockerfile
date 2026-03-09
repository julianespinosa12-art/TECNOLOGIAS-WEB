FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# El microservicio corre en el puerto 4001
EXPOSE 4001

CMD ["node", "index.js"]
