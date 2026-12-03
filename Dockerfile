FROM node:24

# use the same pnpm major that wrote pnpm-lock.yaml
RUN npm install -g pnpm@12.26.0

# Create app directory
WORKDIR /bff

# Install app dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

# Bundle app source (.env is excluded by .dockerignore)
COPY . .

EXPOSE 8182

# API_TOKEN comes from the environment at run time:
#   docker run --rm -p 8182:8182 --env-file .env <image>
CMD pnpm exec vc dev --listen 8182 --token "$API_TOKEN"
