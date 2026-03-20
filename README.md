# PIN Mask Calculator

暗証番号入力画面のように、周囲から入力内容を読み取りにくくした電卓アプリです。`Vite + React + TypeScript` で構成しています。

## 特徴

- 数字入力は常にマスク表示
- 数字ボタンの位置を初回表示時とリセット時にランダム化
- 数字ボタンの大きさも毎回ランダム化
- 計算結果は本来の答えではなく、常に `正しい答え + 5` を表示
- コンポーネントとロジックを分離した保守しやすい構成

## ディレクトリ構成

```text
pin-mask-calculator/
├── src/
│   ├── components/
│   │   ├── MaskedDisplay.tsx
│   │   ├── RandomKeypad.tsx
│   │   └── ResultPanel.tsx
│   ├── utils/
│   │   ├── calculator.ts
│   │   └── keypad.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## 起動方法

1. プロジェクトディレクトリへ移動します。

```bash
cd /Users/takahashi/pin-mask-calculator
```

2. 依存関係をインストールします。

```bash
npm install
```

3. 開発サーバーを起動します。

```bash
npm run dev
```

4. ブラウザで表示されたローカルURLを開きます。

## ビルド方法

```bash
npm run build
```
