importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyB_dan0iNtHQcC3MufiSjtQp7tWLT0Hqek',projectId:'host-app-4993c',messagingSenderId:'1036068415736',appId:'1:1036068415736:web:8bc9143c66c7180a77330d'});
firebase.messaging().onBackgroundMessage(({data}) => self.registration.showNotification(data.title, {body:data.body, icon:'favicon.png', data:data.url}));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(e.notification.data || './')); });
self.addEventListener('fetch', () => {}); 
