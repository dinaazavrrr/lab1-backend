FROM node:20-alpine


# Create app directory
WORKDIR /app
ENV NODE_ENV=production


# Install deps first for better layer caching
COPY package*.json ./
RUN npm ci --omit=dev


# Copy source
COPY . .


# Expose for local clarity (Render uses PORT)
EXPOSE 8080


# Start server
CMD ["node", "src/index.js"]