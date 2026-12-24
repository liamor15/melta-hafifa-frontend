#build stage
FROM node:20.10.0-alpine AS build
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate
COPY ./package*.json ./
RUN pnpm install --silent --production=false
COPY . .
RUN pnpm run build

#production stage
FROM node:20.10.0-alpine
COPY --from=build /app/package*.json ./
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate
RUN pnpm install --silent --production
COPY --from=build /app/dist /dist
EXPOSE 8000
CMD ["pnpm", "start"]
