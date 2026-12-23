# Inicio de sesión con Google y datos en la nube

La app usa Firebase (Authentication y Firestore). Sin configurar, funciona solo en el móvil, como siempre.

## Configurarlo (una vez)
1. En https://console.firebase.google.com crea un proyecto. El plan gratuito (Spark) basta y no pide tarjeta.
2. **Authentication → Sign-in method**: activa solo **Google**.
3. **Authentication → Settings → Authorized domains**: añade el dominio donde se publica la app (`<usuario>.github.io`).
4. **Firestore Database**: crea la base de datos en modo producción, en una región europea.
5. **Firestore → Rules**: pega `firestore.rules`, cambia `CORREO_AUTORIZADO` por tu correo y publica. No subas ese correo al repo.
6. **Configuración del proyecto → Tus apps → Web**: registra la app y copia `firebaseConfig`.
7. Crea `.env.production` con esa configuración como JSON, en una línea:
   ```
   VITE_FIREBASE_CONFIG={"apiKey":"…","authDomain":"…","projectId":"…","appId":"…"}
   ```
   Estos valores no son secretos: identifican el proyecto. Lo que protege los datos son las reglas del paso 5.

## Qué se guarda
- En la nube: entrenos, notas y la rutina, en `users/{uid}/records`. El estado del día se queda en el móvil.
- La app escribe siempre primero en el móvil y sube después; sin conexión, sube al recuperarla.
- Si la misma sesión o nota cambia en dos dispositivos, gana el cambio más reciente.
- La primera vez en un dispositivo se guarda una copia en `plan_fitness_backup_before_cloud`.
