
FROM node:26-alpine

WORKDIR /app

COPY package*.json ./
COPY index.js ./

CMD ["node", "-e", "const { greet } = require('./index'); console.log(greet('Docker'));"]
