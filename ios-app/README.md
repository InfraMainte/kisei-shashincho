# 規制写真帳（iPhoneアプリ版）

Webアプリ（1つ上のフォルダの index.html）を、iPhoneアプリとして組み立てるためのXcodeプロジェクトです。
Xcodeだけで組み立てられるよう、必要な部品は同梱しています（Node.jsなどは不要）。

## 開くファイル
`ios-app/ios/App/App.xcodeproj` をXcodeで開きます。

## アプリ版だけの動き
- 「撮影する」で撮った写真は、自動でiPhoneの写真アプリにも保存
- 「本体に保存」は「ファイル」アプリの「このiPhone内 › 規制写真帳」に保存
- 「ほかのアプリへ送る」はiPhoneの共有画面

## 画面や機能を直したとき（開発者向け）
1. 1つ上の index.html を直す
2. このフォルダで `npm install` → `npm run sync`（Node.js 24以上）
3. `ios/App/CapApp-SPM/symlinks/capacitor-ios` が再びリンクになるので、`node_modules/@capacitor/ios` の Package.swift・Sources・LICENSE を実体としてコピーし直す
