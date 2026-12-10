# builder
FROM --platform=$BUILDPLATFORM node:26.14.0-alpine@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f AS builder

WORKDIR /app
COPY package*.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json ./

RUN npm install -g pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN mkdir -p /db && touch /db/data.db
RUN pnpm install --frozen-lockfile

COPY . .
COPY .env.example .env

RUN BETTER_AUTH_SECRET=build-only-placeholder \
    BETTER_AUTH_URL=http://localhost:3000 \
    SMTP2GO_API_KEY=build-only-placeholder \
    SMTP2GO_TEMPLATE_ID=build-only-placeholder \
    pnpm run build
RUN rm -r /db


# runner
FROM --platform=$TARGETPLATFORM node:26.14.0-alpine@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f

WORKDIR /app

RUN npm install -g pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --prod --frozen-lockfile

COPY --from=builder /app/build build/
COPY drizzle/ drizzle/

EXPOSE 3000
ENV NODE_ENV=production

CMD ["node", "build"]
