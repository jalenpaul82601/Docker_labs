FROM node:22

WORKDIR /app

#copy package.json and package-lock.json
COPY package*.json .
#Install depencdencies
RUN npm ci
#copy source code
COPY src/index.js index.js
#expose application port
EXPOSE 3000
#Start the application
CMD ["node", "index.js"]