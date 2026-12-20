// ============================================================
//  ボドゲ会ナビ 接続設定
//
//  下の「const firebaseConfig = { ... };」の部分を、
//  Firebase の画面でコピーしたものに、丸ごと置き換えてください。
//  (手順書の STEP 2 を参照)
//
//  ここに書く値は「どの Firebase に接続するか」を示す番地のようなもので、
//  公開されても問題ありません。データは合言葉とルールで守られます。
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyA0C4259I36Ou8oZSgmMO8uuhmCK6ZZoeQ",
  authDomain: "bodoge-navi-ab84b.firebaseapp.com",
  projectId: "bodoge-navi-ab84b",
  storageBucket: "bodoge-navi-ab84b.firebasestorage.app",
  messagingSenderId: "246767322078",
  appId: "1:246767322078:web:34c7f7cbd15f071f5d134f"
};

// ↓ この行は消さないでください
window.BGNAVI_CONFIG = firebaseConfig;
