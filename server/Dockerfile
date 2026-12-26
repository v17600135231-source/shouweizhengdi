FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY ops.js app.js database.js store.js index.js ./
USER node
EXPOSE 80
CMD ["node","index.js"]
