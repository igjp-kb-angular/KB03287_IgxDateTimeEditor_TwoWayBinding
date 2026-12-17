# IgxDateTimeEditorディレクティブで双方向バインドを行う

IgxDateTimeEditor ディレクティブを指定した `input` 要素を、`ngModel` で TypeScript 側の `Date` 値に双方向バインドするサンプルです。
入力ボックスに日付を入力すると `Date` 型の値が `ngModel` に反映され、その値を下のテキストエリアに表示します。

詳しい解説は、KB 記事「[IgxDateTimeEditorディレクティブで双方向バインドを行う。](https://kb.jp.infragistics.com/?p=3287)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `input` 要素に `[igxDateTimeEditor]="'yyyy/MM/dd'"` と `[(ngModel)]="date"` を指定し、同じ値をテキストエリアに表示しています。
- [src/app/home/home.ts](src/app/home/home.ts): `ngModel` に渡す `date` を `signal` で持っています。`FormsModule` も import しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
