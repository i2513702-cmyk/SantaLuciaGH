# Prototipo dinámico · Santa Lucía Servicio Técnico

Prototipo HTML/CSS/JS sin dependencias de build. Usa el **Branding real del proyecto** (paleta, tipografía, contenido y assets locales).

## Cómo abrirlo

### Opción 1: abrir directo
Abre `prototipo/index.html` en tu navegador. Las imágenes están incluidas en `prototipo/assets/img/`.

### Opción 2: servidor local
Desde la raíz del repo:

```powershell
python -m http.server 8765 --directory prototipo
```

Luego abre `http://localhost:8765`.

## Páginas incluidas

| Archivo | Flujo | Interacciones |
|---|---|---|
| `index.html` | Landing pública | Navbar responsive, hero, servicios, productos destacados, agregar al carrito, formulario de contacto con validación, WhatsApp flotante |
| `tienda.html` | Catálogo + carrito | Búsqueda en tiempo real, filtros por marca/categoría/ofertas, ordenar por precio, modal de detalle, galería, carrito con cantidades, IGV 18% y total |
| `cita.html` | Agendamiento | Flujo por pasos, validaciones, tipo de atención taller/domicilio, selector de fecha y horarios, resumen lateral, modal de confirmación |
| `checkout.html` | Checkout | Datos de cliente, compra como invitado, métodos de pago (Yape, efectivo, transferencia, tarjeta), resumen del pedido, confirmación |
| `login.html` | Acceso interno | Fondo animado, tarjeta glass, mostrar/ocultar contraseña, validación, intentos restantes y bloqueo simulado |
| `admin.html` | Panel admin | Dashboard operativo, ventas y pedidos, productos, inventario, citas, reparaciones, usuarios, reportes, seguridad, configuración y libro de reclamaciones; filtros, modales y acciones simuladas |

## Datos de prueba

El carrito se guarda en `localStorage` con la clave `sl_proto`. Para reiniciarlo:

```js
localStorage.removeItem('sl_proto');
```

O desde la consola del navegador: `clearCart()`.

## Notas

- Todos los precios están en **S/** e incluyen **IGV 18%**.
- Las imágenes son las del repositorio (`app/static/img/`), no hay dependencias externas.
- El prototipo es **responsive** (desktop, tablet y mobile).
- Los datos de productos, pedidos, citas, reparaciones y reclamos son de ejemplo para demostrar los estados dinámicos.
- No hay backend: los formularios simulan el envío y muestran estados de éxito/error.

## Próximos pasos sugeridos

1. Agregar pantalla de **login** con el estilo animado del proyecto real.
2. Agregar **detalle de producto** como página completa (hoy está en modal).
3. Agregar **mi perfil** y **mis pedidos**.
4. Agregar **libro de reclamaciones** y **panel técnico** independiente.
5. Convertir el prototipo en componentes si se decide migrar a React/Vue.
