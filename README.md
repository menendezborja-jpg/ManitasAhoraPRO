# ManitasAhoraPRO 3.4 — Expo JS Starter

## Requisitos
- Node.js LTS (tú tienes v22.x)
- npm

## Pasos
1. Descomprime el ZIP.
2. Entra a la carpeta por Terminal:
   cd ~/Downloads/ManitasAhoraPRO_3_4_Expo_JS_Starter
3. Instala dependencias:
   npm install
4. Arranca:
   npx expo start
5. Pulsa 'w' para abrir la versión web o escanea el QR con Expo Go.

## Novedades 3.4
- Animaciones suaves (fade/slide) en Home y Surveyors
- Tema claro automático (adapta colores si el sistema está en dark)
- Icono 1024x1024 y Splash listos para tiendas
- 8 idiomas listos (incluye zh-CN y ar RTL)

## Publicación (EAS)
1) npm install -g eas-cli
2) eas login
3) eas build:configure
4) Android: eas build -p android --profile production
5) iOS: eas build -p ios --profile production
6) Enviar: eas submit -p android / eas submit -p ios