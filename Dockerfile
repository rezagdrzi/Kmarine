FROM oven/bun:1-debian

WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=8080 \
    HOSTNAME=0.0.0.0 \
    DATABASE_URL=file:/app/db/custom.db

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY . .

RUN bun install \
    && bunx prisma generate \
    && bun run build \
    && mkdir -p /app/db

EXPOSE 8080

CMD ["sh", "-c", "bunx prisma db push --accept-data-loss && bun scripts/seed.ts && bun .next/standalone/server.js"]
