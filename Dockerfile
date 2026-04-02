FROM oven/bun
RUN apt update -y && apt install curl -y
WORKDIR /app

COPY package.json .
COPY bun.lock .

RUN bun install --production

COPY src src
COPY tsconfig.json .
COPY drizzle.config.ts .

ENV NODE_ENV production
CMD ["bun", "src/index.ts"]

EXPOSE 3333