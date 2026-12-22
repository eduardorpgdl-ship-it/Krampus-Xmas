# 🎄 Tarjeta Digital Navideña Biker — Andy Reyes

Tarjeta digital navideña interactiva desarrollada para **Andy Reyes**, lista para publicarse directamente en **GitHub Pages** sin necesidad de compilación.

## ✨ Características
- **Portada interactiva de Krampus**: al abrir la URL aparece Krampus en un ambiente invernal biker con un sello brillante al centro (`Toca para abrir`).
- **Audio automático al tocar**: al dar tap en el símbolo central, se reproduce la canción navideña de Krampus (`assets/krampus-song.mp3`) con controles flotantes de sonido/pausa.
- **Animación de texto con caída y rebote**: el mensaje navideño y la firma `Att. Andy Reyes` caen desde arriba con efecto elástico de rebote al acomodarse.
- **Efectos ambientales**: nieve cayendo, brasas navideñas y chispas al abrir la tarjeta.
- **Publicidad integrada de Kinetra Digital**: bloque final con crédito `Desarrollado por: Kinetra Digital`, logotipo oficial y botones pequeños para **Web**, **Instagram** y **WhatsApp** (con mensaje precargado para cotizaciones).

## 🔗 Cómo actualizar los enlaces de Kinetra Digital
Abre el archivo `script.js` y edita las primeras líneas en `KINETRA_CONFIG`:

```js
const KINETRA_CONFIG = {
  websiteUrl: "https://tu-web-real.com",
  instagramUrl: "https://instagram.com/tu_usuario",
  whatsappNumber: "5215512345678", // Código de país + número sin + ni espacios
  whatsappMessage: "¡Hola Kinetra Digital! Vi la tarjeta navideña de Andy Reyes y me gustaría cotizar un proyecto digital."
};
```

## 🚀 Cómo publicar en GitHub Pages
1. Crea un repositorio público en GitHub (por ejemplo `navidad-andy-reyes`).
2. Sube todos los archivos de esta carpeta (`index.html`, `styles.css`, `script.js` y la carpeta `assets/`).
3. Ve a **Settings → Pages → Build and deployment → Source: Deploy from a branch**, selecciona `main` y carpeta `/ (root)`, y guarda.
4. En 1-2 minutos tu tarjeta estará en vivo en `https://tu-usuario.github.io/navidad-andy-reyes/` lista para compartir por WhatsApp e Instagram.
