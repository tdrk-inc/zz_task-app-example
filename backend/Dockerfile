# 1段目: ビルドする
FROM node:22 AS build
WORKDIR /backend
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

# 2段目: 動かすのに必要なものだけを持ってくる
FROM node:22-slim
WORKDIR /backend
ENV NODE_ENV=production
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production
COPY --from=build /backend/dist ./dist
COPY db ./db
CMD ["sh", "-c", "yarn migration:run && yarn start:prod"]
