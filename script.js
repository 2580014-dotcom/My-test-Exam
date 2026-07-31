// HTMLの要素を取得
const greeting = document.getElementById('greeting');
const button = document.getElementById('change-btn');

// 切り替えるメッセージのリスト
const messages = [
    "Hello, World!",
    "こんにちは、世界！",
    "Bonjour le monde!",
    "Hallo Welt!",
    "¡Hola Mundo!"
];

let currentIndex = 0;

// ボタンをクリックした時の動作を設定
button.addEventListener('click', () => {
    // 次のメッセージへインデックスを進める
    currentIndex = (currentIndex + 1) % messages.length;
    
    // テキストを更新
    greeting.textContent = messages[currentIndex];
});