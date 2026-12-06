// Configuración de la app.
// EXEC_URL: la "URL de la aplicación web" del Apps Script (termina en /exec).
// No es secreta: lo secreto es el código, que se escribe en la app.
//
// FIREBASE y VAPID_KEY son para las notificaciones push (opcionales: si se dejan
// vacíos, la app funciona igual pero sin notificaciones). Los pasos para llenarlos
// están en el LEEME, Parte E. Tampoco son secretos: son identificadores públicos
// del proyecto de Firebase, pensados para ir en el código de la página.
var WL_CONFIG = {
  EXEC_URL: 'https://script.google.com/macros/s/AKfycbw_eTkUhbzbQUxHYEul4AHCoziSmaYBK6o3pD8Wj9fe7-usaFOzQnR6W-NixTzd_LI/exec',

  FIREBASE: {
    apiKey: 'AIzaSyCjvd_59NpGgQXWx65XTACxOU2_8Z5oglo',
    authDomain: 'watch-list-c2008.firebaseapp.com',
    projectId: 'watch-list-c2008',
    messagingSenderId: '14147440550',
    appId: '1:14147440550:web:b2e3347df73843e3968967'
  },
  VAPID_KEY: 'BJ6p-Y6lSCDsFXYh4sToS9_1oHqpRIxvT1y_5TP6Bi-AB6gts7-rLEGwu7iLQPh0rfDaTOPCc8Zp-Mr8WqmNlUs'
};
