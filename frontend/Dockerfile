FROM node:20-alpine

WORKDIR /app

# Copy only package files first (cache optimization)
COPY package*.json ./

# Fix npm timeout & network issues
RUN npm config set fetch-retries 5 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm config set fetch-retry-maxtimeout 120000 \
 && npm install --no-progress

# Copy rest of the app
COPY . .

# Build Next.js app
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
