/**
 * 交通規制状況写真帳 — Googleドライブ受け取り用（Google Apps Script）
 *
 * 写真帳アプリから送られたファイルを、
 *   規制状況写真帳 / 〇〇橋 / …
 * に保存します。同じ名前のファイルがあれば古い方をゴミ箱に移して置き換えます。
 *
 * 設定：
 *   1. 下の FOLDER_ID が「規制状況写真帳」フォルダのIDになっていることを確認
 *   2. 「プロジェクトの設定」→「スクリプト プロパティ」で
 *        プロパティ：KEY　値：（合言葉。アプリに入力するものと同じ）
 *      を追加
 *   3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *        次のユーザーとして実行：自分
 *        アクセスできるユーザー：全員
 *      で公開し、表示されたURL（…/exec）をアプリに入力
 */
const FOLDER_ID = '1X1Hdj-YHmgDJWXYgqrbNcM--mQVDGQ0t'; // 規制状況写真帳

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const key = PropertiesService.getScriptProperties().getProperty('KEY');
    if (!key) return out({ ok: false, error: 'スクリプトに合言葉（KEY）が設定されていません' });
    if (d.key !== key) return out({ ok: false, error: '合言葉が違います' });

    const root = DriveApp.getFolderById(FOLDER_ID);
    if (d.action === 'ping') return out({ ok: true, folder: root.getName() });

    const bridge = sub(root, d.bridge);
    const dest = d.sub ? sub(bridge, d.sub) : bridge;
    const name = clean(d.name);
    const old = dest.getFilesByName(name);
    while (old.hasNext()) old.next().setTrashed(true);
    const blob = Utilities.newBlob(Utilities.base64Decode(d.data), d.type || 'application/octet-stream', name);
    const file = dest.createFile(blob);
    return out({ ok: true, id: file.getId(), bridgeUrl: bridge.getUrl() });
  } catch (err) {
    return out({ ok: false, error: String(err && err.message || err) });
  }
}

function doGet() {
  return out({ ok: true, message: '交通規制状況写真帳の受け取り用です' });
}

function sub(parent, name) {
  name = clean(name) || '無題';
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function clean(s) {
  return String(s || '').replace(/[\\/:*?"<>|\r\n\t]/g, '_').trim();
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
