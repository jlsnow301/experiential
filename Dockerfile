# Use the official Node.js image for building
FROM node:22 AS builder

# Set the working directory
WORKDIR /app

# Install pnpm globally
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package.json and lockfile
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Verify pnpm and next installation
RUN pnpm -v  # Check pnpm version
RUN ls -l /app/node_modules/.bin  # Check for next binary

# Copy the rest of the application
COPY . .

# Ensure DATABASE_URL has a fallback value to prevent build failure
ENV DATABASE_URL="placeholder_database_url"

# Build Next.js
RUN pnpm run build

# Production image
FROM node:22-slim AS runner
WORKDIR /app

# Install pnpm in the production image
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy only necessary files for production
COPY --from=builder /app/package.json /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/.next /app/.next
COPY --from=builder /app/public /app/public

# Set runtime environment variables
ENV DATABASE_URL="your_database_url"

# Expose the correct port for Cloud Run
ENV PORT 8080
EXPOSE 8080

# Verify the contents of /app and next binary location
RUN ls -l /app  # Ensure all files are copied correctly
RUN ls -l /app/node_modules/.bin  # Verify next binary is installed

# Use npx to run next if it's still not working
CMD ["npx", "next", "start", "-p", "8080"]
