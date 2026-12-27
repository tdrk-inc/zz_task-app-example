FROM node:22 AS build
WORKDIR /frontend
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
# NEXT_PUBLIC_ で始まる値はビルド時に埋め込まれる
ARG NEXT_PUBLIC_GRAPHQL_API_URL
ENV NEXT_PUBLIC_GRAPHQL_API_URL=$NEXT_PUBLIC_GRAPHQL_API_URL
RUN yarn build

FROM node:22-slim
WORKDIR /frontend
ENV NODE_ENV=production
COPY --from=build /frontend ./
CMD ["yarn", "start"]
