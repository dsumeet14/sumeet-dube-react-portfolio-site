# Use a lightweight Node.js image
FROM node:18-alpine

# Create app directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the server code and .env
COPY server.js ./
COPY .env ./

# Expose the port
EXPOSE 3000

# Start the brain
CMD ["node", "server.js"]