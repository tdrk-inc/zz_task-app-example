# Yaru（タスク管理アプリ）研修用サンプルコード

研修資料（タスク管理アプリ：要件定義からリリースまで）の完成コードです。
ブランチ `chapterNN` は、その章を**終えた時点**の状態です。このブランチは 14章までの内容です。

研修資料: https://app.notion.com/p/443d390db5c381a08457e926198db962

## 使い方

```bash
git switch chapter17                               # 見比べたい章へ
cp backend/.env.example backend/.env               # 11章以降
cp frontend/.env.local.example frontend/.env.local # 19章以降
docker compose run --rm --no-deps app yarn install
docker compose run --rm --no-deps web yarn install
docker compose up -d
docker compose exec app yarn migration:run         # 14章以降
```

`app` と `web` が起動するのは、それぞれ12章・13章以降です。
自分の作業中のフォルダとは別の場所に clone して、見比べる用途で使ってください。
