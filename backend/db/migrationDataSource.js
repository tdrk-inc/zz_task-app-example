require("dotenv").config();
const { DataSource } = require("typeorm");

// マイグレーション用の接続設定（ビルド後の dist を読む）
module.exports = new DataSource({
  type: "postgres",
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [__dirname + "/../dist/**/*.entity.js"],
  migrations: [__dirname + "/migrations/*.js"],
});
