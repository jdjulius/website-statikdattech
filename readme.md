# StatikDat Tech - Blog de Estadística

Blog profesional de estadística, análisis de datos y ciencia de datos construido con React, TypeScript, Vite y Tailwind CSS.

## 🚀 Características

- **Feed de Posts Estilo Redes Sociales** - Página principal con posts interactivos
- **Secciones Especializadas**:
  - 📊 Posts de blog sobre estadística
  - 🎓 Cursos de estadística y análisis de datos
  - 📰 Noticias de la industria
  - 📚 Publicaciones académicas
  - 🛠️ Herramientas y software
  - 📧 Formulario de contacto
- **Diseño Responsivo** - Optimizado para móvil y escritorio
- **Componentes Reutilizables** - Arquitectura modular y escalable
- **Navegación Intuitiva** - UX optimizada para el contenido educativo

## 🛠️ Stack Tecnológico

- **Frontend**: React 18.3.1 + TypeScript 5.6.3
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 3.4.17 + tailwindcss-animate
- **Routing**: React Router DOM 7.6.3
- **Icons**: Lucide React
- **Email**: @emailjs/browser (para formularios)
- **Code Quality**: Biome 1.9.4 + Prettier
- **CSS Processing**: PostCSS + Autoprefixer

## 📦 Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/website-statikdattech.git
   cd website-statikdattech
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Visita** http://localhost:5173

## 📜 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo con hot reload
- `npm run build` - Build de producción
- `npm run preview` - Preview del build de producción
- `npm run lint` - Linting con Biome + TypeScript check
- `npm run format` - Formateo de código con Biome

## 🏗️ Arquitectura del Proyecto

```
src/
├── components/
│   └── sections/          # Componentes reutilizables
├── pages/                 # Páginas principales
├── data/                  # Datos mock y configuración
├── types/                 # Tipos TypeScript
├── services/              # Servicios (email, etc.)
├── utils/                 # Utilidades
└── index.css             # Estilos globales
```

## 🎨 Sistema de Diseño

- **Colores Primarios**: Azules (#3b82f6, #2563eb)
- **Colores Secundarios**: Verdes (#10b981, #059669)
- **Tipografía**: Inter (principal), JetBrains Mono (código)
- **Componentes**: Cards, botones, formularios con design system consistente
- **Animaciones**: Transiciones suaves con Tailwind CSS

## 📱 Páginas Incluidas

1. **Inicio** - Feed principal con posts más recientes
2. **Posts** - Listado completo con filtros y búsqueda
3. **Post Detail** - Vista detallada de artículos
4. **Cursos** - Catálogo de cursos con información detallada
5. **Curso Detail** - Información completa del curso
6. **Noticias** - Noticias de la industria de datos
7. **Publicaciones** - Papers y publicaciones académicas
8. **Herramientas** - Catálogo de software y herramientas
9. **Contacto** - Formulario de contacto funcional

## 🧩 Componentes Principales

- **Navigation** - Barra de navegación responsiva
- **PostCard** - Tarjeta de post con interacciones sociales
- **Footer** - Pie de página con enlaces y contacto
- **WhatsAppButton** - Botón flotante de WhatsApp
- **Formularios** - Componentes de contacto con validación

## 🚀 Deploy

### Netlify (Recomendado)

1. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Redirects**: Ya incluye configuración en `public/_redirects`

### Vercel

1. **Auto-detecta** la configuración de Vite
2. **Variables de entorno**: Configura si es necesario

## 🔧 Configuración

### Variables de Entorno (Opcional)

Crea un archivo `.env.local`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_USER_ID=your_user_id
VITE_GA_MEASUREMENT_ID=your_ga_id
```

### Personalización

1. **Colores**: Edita `tailwind.config.js`
2. **Datos**: Modifica `src/data/mockData.ts`
3. **Componentes**: Personaliza en `src/components/sections/`
4. **Tipos**: Ajusta interfaces en `src/types/index.ts`

## 📝 Licencia

MIT License - Ve el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**StatikDat Tech Team**
- Email: info@statikdattech.com
- Website: [statikdattech.com](https://statikdattech.com)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
