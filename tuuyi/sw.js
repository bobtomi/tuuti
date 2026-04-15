/**
 * サービスワーカーファイル
 * このファイルはブラウザのタブが閉じられても「バックグラウンド」で待機します。
 */

// 通知がクリックされたときの処理
self.addEventListener('notificationclick', function(event) {
    // 通知を閉じる
    event.notification.close();

    // 通知に保存されていたURL（またはトップページ）を開く
    const targetUrl = event.notification.data?.clickUrl || '/';

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windowClients => {
            // すでにページが開いていればフォーカスし、なければ新しく開く
            for (let i = 0; i < windowClients.length; i++) {
                let client = windowClients[i];
                if (client.url === targetUrl && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
});

// インストール・更新時の処理（デバッグを楽にするため）
self.addEventListener('install', event => {
    self.skipWaiting();
});