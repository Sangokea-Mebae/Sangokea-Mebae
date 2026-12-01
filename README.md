■ 日常の作業フロー

★mainで直接作業する場合

```
git pull origin main
作業を行う
git status
git add .
git commit -m "修正内容"
git push origin main
```

★作業用ブランチを使う場合

```

git switch main
git pull origin main
git switch -c feature/task-name
作業を行う
git status
git add .
git commit -m "修正内容"
git push -u origin feature/task-name

その後、GitHubでPull Requestを作成。

```
