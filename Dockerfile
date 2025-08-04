# Multi-stage build for CityRoosts Web Application
FROM node:18-alpine as builder

# Set working directory
WORKDIR /app

# Copy web application files
COPY web/package*.json ./web/
COPY web/ ./web/

# Install dependencies and build
WORKDIR /app/web
RUN npm install
RUN npm run build

# Production stage
FROM node:18-alpine as production

# Create app directory
WORKDIR /app

# Copy built application
COPY --from=builder /app/web/build ./build
COPY --from=builder /app/web/package*.json ./

# Install production dependencies
RUN npm install --only=production

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S cityroosts -u 1001

# Change ownership to non-root user
RUN chown -R cityroosts:nodejs /app
USER cityroosts

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/ || exit 1

# Start the application
CMD ["npm", "start"]
