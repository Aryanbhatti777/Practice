FROM node:22

WORKDIR /app

COPY ./package-lock.json .

COPY ./package.json .

RUN npm install 

COPY . .

RUN npm run build

CMD ["npm", "run", "start"]