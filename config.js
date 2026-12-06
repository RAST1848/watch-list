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
    apiKey: '',            // Firebase → Configuración del proyecto → General → "apiKey"
    authDomain: '',        // "authDomain" (algo como tu-proyecto.firebaseapp.com)
    projectId: '',         // "projectId"
    messagingSenderId: '', // "messagingSenderId"
    appId: ''              // "appId"
  },
  VAPID_KEY: ''            // Firebase → Cloud Messaging → Certificados push web → "Clave pública"
};
