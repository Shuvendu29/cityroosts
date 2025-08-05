# Multi-stage build for CityRoosts Web Application - Google Cloud Optimized
FROM node:18-alpine as builder

# Set working directory
WORKDIR /app

# Copy web application files
COPY web/package*.json ./web/
COPY web/ ./web/

# Install dependencies and build
WORKDIR /app/web
RUN npm ci --only=production
RUN npm run build

# Production stage optimized for Cloud Run
FROM node:18-alpine as production

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create app directory
WORKDIR /app

# Copy built application
COPY --from=builder /app/web/build ./build
COPY --from=builder /app/web/package*.json ./

# Install serve to serve static files
RUN npm install -g serve

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S cityroosts -u 1001 -G nodejs

# Change ownership to non-root user
RUN chown -R cityroosts:nodejs /app
USER cityroosts

# Expose port (Cloud Run expects port from environment variable)
EXPOSE $PORT

# Health check endpoint
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:$PORT/ || exit 1

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the application with serve, using PORT environment variable
CMD ["sh", "-c", "serve -s build -l ${PORT:-3000}"]
