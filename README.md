# Landing Page E-commerce - Angular 18

Landing page moderna y minimalista para venta de productos online. Diseñada para maximizar conversiones con un diseño limpio y profesional.

## 🛍️ Características

### Diseño E-commerce Premium
- Minimalista moderno (blanco/negro + verde acento)
- Tipografía Montserrat (premium)
- Visual product-focused
- Optimizada para conversión

### 📋 Componentes

1. **Header** - Navbar con carrito de compras
2. **Hero** - Producto principal con precio, rating y selector de cantidad
3. **Features** - 4 características clave del producto
4. **Specs** - Especificaciones técnicas detalladas
5. **Gallery** - Galería de imágenes del producto
6. **Reviews** - Reseñas de clientes verificados (4.9/5)
7. **Guarantees** - Garantías, envío y devoluciones
8. **CTA** - Llamado a acción final
9. **Footer** - Footer con métodos de pago

## 🎨 Diseño

- **Tema**: Minimalista premium
- **Color primario**: Negro (#000000)
- **Color acento**: Verde (#00C853)
- **Tipografía**: Montserrat
- **Estilo**: Clean, moderno, enfocado en producto

## 🎯 Público Objetivo

Ideal para:
- ✅ **Productos tecnológicos** (audífonos, gadgets, electrónicos)
- ✅ **Moda y accesorios** premium
- ✅ **Productos lifestyle** (relojes, perfumes, etc.)
- ✅ **Cualquier producto** que requiera venta directa

## 💡 Elementos Clave E-commerce

### Optimización de Conversión
- ✅ **Precio destacado** con descuento visible (-30%)
- ✅ **Rating y reseñas** (4.9★ - 2,847 reseñas)
- ✅ **Urgencia** ("Solo quedan pocas unidades")
- ✅ **Trust badges** (Envío gratis, devoluciones, garantía)
- ✅ **Selector de cantidad** integrado
- ✅ **Botón "Agregar al carrito"** prominente
- ✅ **Galería de imágenes** del producto
- ✅ **Especificaciones técnicas** completas

### Elementos de Confianza
- ✅ Reseñas verificadas
- ✅ Envío gratis en 24-48h
- ✅ Devoluciones gratis 30 días
- ✅ Garantía 2 años
- ✅ Compra segura (SSL)
- ✅ Múltiples métodos de pago

## 🚀 Tecnología

- **Angular 18**
- **Standalone Components**
- **TypeScript 5.5**
- **SCSS** con variables CSS
- **Responsive Design**

## 📦 Requisitos

- Node.js 20.19+
- npm 10+

## 🛠️ Instalación

1. Usar Node.js 20:
```bash
nvm use
```

2. Instalar dependencias:
```bash
npm install
```

## 🚀 Desarrollo

```bash
npm start
```

Abrir: `http://localhost:4200/`

## 🏗️ Build

```bash
npm run build
```

## 🎨 Personalización

### Cambiar producto
Todo el contenido está en los componentes TypeScript:

**Hero** (`src/app/components/hero/hero.ts`):
- Precio, nombre, descripción

**Features** (`src/app/components/features/features.ts`):
- Características del producto

**Specs** (`src/app/components/specs/specs.ts`):
- Especificaciones técnicas

**Reviews** (`src/app/components/reviews/reviews.ts`):
- Reseñas de clientes

### Cambiar colores
Editar `src/styles.scss`:
```scss
:root {
  --primary-color: #000000;      /* Negro */
  --accent-color: #00C853;       /* Verde */
}
```

### Cambiar marca
Buscar "SOUNDPRO" en:
- `src/app/components/header/header.html`
- `src/app/components/footer/footer.html`

## 📱 Responsive

- ✅ Mobile First
- ✅ Tablet optimizado
- ✅ Desktop premium
- ✅ Imágenes adaptativas
- ✅ Grids flexibles

## 🛒 Funcionalidades E-commerce

### Incluidas
- ✅ Selector de cantidad
- ✅ Botón agregar al carrito
- ✅ Indicador de carrito
- ✅ Galería de imágenes
- ✅ Reseñas con rating
- ✅ Especificaciones técnicas
- ✅ Badges de urgencia/descuento

### Para Integrar
- [ ] Carrito funcional completo
- [ ] Checkout/pasarela de pago
- [ ] Sistema de inventario
- [ ] Backend de pedidos
- [ ] Gestión de envíos

## 📋 Estructura

```
landing-ecommerce/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/         # Header con carrito
│   │   │   ├── hero/           # Producto + precio
│   │   │   ├── features/       # Características
│   │   │   ├── specs/          # Especificaciones
│   │   │   ├── gallery/        # Galería
│   │   │   ├── reviews/        # Reseñas
│   │   │   ├── guarantees/     # Garantías
│   │   │   ├── cta/            # CTA final
│   │   │   └── footer/         # Footer
│   │   ├── app.ts
│   │   └── app.html
│   ├── styles.scss             # Tema minimalista
│   └── index.html
├── .nvmrc                      # Node.js 20
└── README.md
```

## 💰 Ejemplo de Producto

El demo usa **Audífonos Wireless Premium**:
- Precio: $3,499 (antes $4,999)
- Rating: 4.9/5 estrellas
- 2,847 reseñas
- 40 horas de batería
- Cancelación de ruido activa

**Fácil de cambiar** por cualquier otro producto modificando los arrays de datos en cada componente.

## 🎨 Paleta de Colores

```
Negro Principal:    #000000
Gris Oscuro:        #333333
Verde Acento:       #00C853
Verde Hover:        #00A844
Blanco:             #FFFFFF
Gris Claro:         #FAFAFA
```

## 📄 Licencia

MIT License

---

**Desarrollado con ❤️ para E-commerce**
*Landing Page Premium - Optimizada para Conversión*

