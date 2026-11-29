FROM node:20-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# Copy source and build production frontend
COPY . .
RUN npm run build

# Expose unified HTTP + WebSocket port
EXPOSE 3001

ENV PORT=3001
ENV NODE_ENV=production

CMD ["node", "server/server.js"]
