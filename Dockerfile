FROM oven/bun:1-alpine

# Set working directory
WORKDIR /app

# Install opencode-ai globally
RUN bun install -g opencode-ai

# Copy package files
COPY package.json ./

# Install dependencies
RUN bun install

# Copy application code
COPY . .

# Run the application with watch mode
CMD ["bun", "run", "--watch", "index.ts"]
