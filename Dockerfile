# Stage 1: Build
FROM node:22 AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy only package files to leverage caching
COPY package.json pnpm-lock.yaml ./

# Install dependencies (will use cache if unchanged)
RUN pnpm install

# Copy the rest of the project
COPY . .

# Build the app
RUN pnpm run build

# Stage 2: Run
FROM node:22 AS runner

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

ENV NODE_ENV=production

# Copy everything from builder
COPY --from=builder /app .

# Expose port
EXPOSE 3000

# Start the app
CMD ["pnpm", "start"]



