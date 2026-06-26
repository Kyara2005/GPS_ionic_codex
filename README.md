# GPS Background Ionic

Aplicacion Ionic/Angular con Capacitor para registrar ubicaciones en primer plano y segundo plano en Android.

## Ejecutar

```bash
flutter clean
flutter pub get
flutter run (preferencia: conectar el celular por medio de USB para que se pruebe mediante el telefono habilitando las opciones de depuracion por USB e Instalar aplicaciones por USB)
o tambien:
flutter build apk --debug
flutter build apk --release
```

APK generado:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Prueba en telefono Android

1. Instala el APK en un telefono fisico con GPS activo.
2. Abre la app y toca `Permisos`; en Android 11+ confirma que ubicacion permita `Permitir todo el tiempo`.
3. Vuelve a la app y toca `Iniciar GPS`.
4. Verifica que Android muestre la notificacion persistente `Rastreo GPS activo`.
5. Minimiza la app durante 5 a 10 minutos y camina o desplaza el telefono al menos 10 metros.
6. Abre la app otra vez.
7. La seccion `Ubicaciones` debe mostrar registros con estado `segundo plano`; el contador `Segundo plano` debe ser mayor que 0.

## Capturas del funcionamiento
