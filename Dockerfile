FROM node:24

# use the same pnpm major that wrote pnpm-lock.yaml
RUN npm install -g pnpm@12.26.0

# Create app directory
WORKDIR /bff

# Install runtime dependencies only (no vercel cli needed)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile --prod

# Bundle app source (.env is excluded by .dockerignore)
COPY . .

EXPOSE 8182

# serves / and /graphql, like vercel.json - no Vercel token needed
CMD ["node", "docker-server.js"]
