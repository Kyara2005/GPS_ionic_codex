# GPS Background Ionic

Aplicacion Ionic/Angular con Capacitor para registrar ubicaciones en primer plano y segundo plano en Android.

Nota: las cuatro aplicaciones constan con su respectivo icono
<img width="720" height="288" alt="image" src="https://github.com/user-attachments/assets/2a9a9f89-53b3-4292-9aaf-61de583fbc43" />

## Video demostrativo

El video cuenta con una duración de 3 minutos y se encuentra subido en la red social de Tiktok:

**Video:**
https://vt.tiktok.com/ZSCDfdtyR/

---

## Informe

En este informe se encuentra las comparaciones mejor organizadas:
https://docs.google.com/document/d/13bJAG8kSKy69kUsnu-6VIb6kkAE-Fg-A/edit?usp=sharing&ouid=102007950152418730246&rtpof=true&sd=true

---

## Ejecutar

```bash
npm install

ionic serve

# Ejecutar en Android
ionic cap add android
ionic cap sync android
ionic cap run android

# Generar APK Debug
cd android
En build/ Generate App bundles o APK 
Generar APKS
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

--------------------------

## Capturas del funcionamiento

--------------------------

## Pantalla de inicio
<img width="30%" alt="image" src="https://github.com/user-attachments/assets/65a0e357-4ffd-4c8e-b64b-59f0c5ad6a8e" />

### Nota: Como se realizo pruebas anteriores dentro de la aplicación, se implementó un botón de limpieza de las actividades y conteo
<img width="30%" alt="image" src="https://github.com/user-attachments/assets/69c67048-fb87-4163-8c10-69a86fdfb620" />

## Permisos
<p align="center">
  <img width="30%" alt="image" src="https://github.com/user-attachments/assets/2cab4448-d59a-49ad-bd77-2e26f531fe7a" />
  <img width="30%" alt="image" src="https://github.com/user-attachments/assets/0e8a2f91-eb3a-4509-826c-90ffdf459380" />
</p>

## Notificación del uso del GPS en tiempo real
<img width="30%" alt="image" src="https://github.com/user-attachments/assets/139d7feb-2d62-4a65-978e-ff22a56a2550" />

## Historial de seguimiento
<img width="30%" alt="image" src="https://github.com/user-attachments/assets/669e0f53-4c80-4cf4-ba2b-c9865062d24c" />

## Eventos o sucesos realizados dentro de la app
<img width="30%" alt="image" src="https://github.com/user-attachments/assets/c4f8db48-be93-43c6-a93a-64f78f7afea9" />
