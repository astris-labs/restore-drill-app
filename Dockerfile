FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
USER node
CMD ["node", "-e", "setInterval(()=>{},3e6)"]
