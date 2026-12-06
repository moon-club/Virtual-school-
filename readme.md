# 📚 Escuela Virtual

Escuela virtual gratuita con IA. Versión inicial: materias, tareas, temporizador de estudio y gamificación (XP, niveles y rachas).

Sitio estático (HTML + CSS + JS), sin dependencias. Los datos se guardan en el navegador (localStorage).

## Subir a GitHub
```bash
git init
git add .
git commit -m "Primera versión"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/escuela-virtual.git
git push -u origin main
```

## Desplegar en Vercel
1. Entra a vercel.com e inicia sesión con GitHub.
2. **Add New → Project** e importa el repositorio.
3. Framework Preset: **Other**. No hace falta build ni configuración.
4. **Deploy**. Cada `git push` a `main` redespliega solo.

## Siguientes pasos
- Cuentas de usuario y base de datos (Supabase o Firebase)
- Tutor con IA (función serverless en `/api` de Vercel con la API de Claude)
- Cursos y lecciones por materia
- Insignias, misiones diarias y tabla de clasificación
- 
