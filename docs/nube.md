# Inicio de sesión con Google y datos en la nube

La app usa Firebase (Authentication y Firestore). Sin configurar, funciona solo en el móvil, como siempre.

## Configurarlo (una vez)
1. En https://console.firebase.google.com crea un proyecto. El plan gratuito (Spark) basta y no pide tarjeta.
2. **Authentication → Sign-in method**: activa solo **Google**.
3. **Authentication → Settings → Authorized domains**: añade el dominio donde se publica la app (`<usuario>.github.io`).
4. **Firestore Database**: crea la base de datos en modo producción, en una región europea.
5. **Firestore → Rules**: pega `firestore.rules`, cambia los `CORREO_…` por los correos de quienes pueden entrar y publica. No subas esos correos al repo.
6. **Configuración del proyecto → Tus apps → Web**: registra la app y copia `firebaseConfig`.
7. Crea `.env.production` con esa configuración como JSON, en una línea:
   ```
   VITE_FIREBASE_CONFIG={"apiKey":"…","authDomain":"…","projectId":"…","appId":"…"}
   ```
   Estos valores no son secretos: identifican el proyecto. Lo que protege los datos son las reglas del paso 5.

## Dar o quitar acceso a alguien
En **Firestore → Rules**, añade o quita su correo de Google en la lista de `isInvited` y pulsa **Publicar**. Tarda alrededor de un minuto. No hace falta publicar la app.

Quitarlo no borra sus datos: están en `users/{uid}/records`. Quien administra el proyecto de Firebase puede verlos en la consola; las demás personas, no.

## Varias cuentas
- Cada cuenta tiene sus entrenos, notas y rutina. Quien entra por primera vez empieza con la rutina original, sin pesos (`STARTER`).
- Si en un dispositivo entra otra cuenta, los datos de la anterior se apartan en `plan_fitness_account_<uid>` y vuelven cuando esa cuenta entra de nuevo.
- El tema, el descanso, el sonido y las veces por semana son del dispositivo, no de la cuenta.

## Qué se guarda
- En la nube: entrenos, notas y la rutina, en `users/{uid}/records`. El estado del día se queda en el móvil.
- La app escribe siempre primero en el móvil y sube después; sin conexión, sube al recuperarla.
- Si la misma sesión o nota cambia en dos dispositivos, gana el cambio más reciente.
- La primera vez en un dispositivo se guarda una copia en `plan_fitness_backup_before_cloud`.
