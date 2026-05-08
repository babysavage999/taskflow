# ⚡ TaskFlow — Gestor de tareas avanzado

Una app de gestión de tareas moderna, colorida y funcional construida con **React + Vite + Tailwind CSS**.

## ✨ Funcionalidades

- ✅ Crear, editar (doble clic) y eliminar tareas
- 🎯 Prioridades: Alta, Media, Baja
- 🏷️ Categorías: Trabajo, Personal, Salud, Estudio, Finanzas, Otro
- 📅 Fecha límite con alerta de vencimiento
- 🔍 Búsqueda en tiempo real
- 📊 Ordenar por prioridad, fecha o recientes
- 📈 Barra de progreso del día
- 🌗 Sidebar con filtros por categoría
- 📱 Diseño responsive (móvil y desktop)

## 🛠️ Tecnologías

| Tecnología | Versión |
|---|---|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |

## 🚀 Instalación y uso

```bash
# 1. Clona el repositorio
git clone https://github.com/babysavage999/taskflow.git

# 2. Entra a la carpeta
cd taskflow

# 3. Instala dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm run dev

# 5. Abre en el navegador
# http://localhost:5173
```

## 📦 Build para producción

```bash
npm run build
```

Los archivos listos para deploy quedan en la carpeta `/dist`.

## 🎨 Estructura del proyecto

```
taskflow/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx     # Navegación lateral
│   │   ├── Header.jsx      # Búsqueda y ordenamiento
│   │   ├── StatsBar.jsx    # Progreso y estadísticas
│   │   ├── TaskInput.jsx   # Formulario de nueva tarea
│   │   └── TaskList.jsx    # Lista de tareas
│   ├── App.jsx             # Lógica principal
│   ├── main.jsx            # Entry point
│   └── index.css           # Estilos globales
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

Hecho con ⚡ React + Tailwind
