# 人生の祝賀会 LP

70・80代のご本人に向けた、生前葬を「人生の祝賀会」として紹介するランディングページです。

## ローカル確認

```sh
python3 -m http.server 4173 -d dist
```

ブラウザで `http://127.0.0.1:4173/` を開きます。

## GitHub Pagesで公開

`main` ブランチへpushすると、`.github/workflows/pages.yml` が `dist/` をGitHub Pagesへ自動公開します。初回のみ、GitHubリポジトリの Settings → Pages → Build and deployment で Source を「GitHub Actions」に設定してください。

サイト本体は `dist/` にあります。
