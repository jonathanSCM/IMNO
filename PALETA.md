# Paleta de colores

Pro Shop: mismo sistema que DIRECTO (misma API y base de datos), con otra marca: paleta morado + menta, ícono del rayo y nombre Pro Shop. Funcionalidad, textos, fuentes y formas son los mismos.

| Uso | Color |
|---|---|
| Marca (botones, enlaces, pestaña activa) | `#6D28D9` (oscuro `#5B21B6`, acento `#8B5CF6`) |
| Fondo de chips y estados suaves | `#EDE9FE` |
| Éxito / completado | menta `#14B88A`, texto `#0A7A5A` |
| Peligro | `#DC2626` |
| Aviso | `#B45309` |
| Texto | `#1B1730`, suave `#4A4663`, tenue `#6F6A88` |
| Fondo de la app / hundido | `#FFFFFF` / `#F5F6FA` |
| Bordes | `#E4E2EE`, fuerte `#CDC9DC` |

Dónde cambiarlos:
- App móvil y web: `apps/mobile/src/constants/theme.ts` y `apps/mobile/src/hooks/useRoleColors.ts` (muchas pantallas aún tienen el color escrito directamente).
- Panel admin: variables al inicio de `apps/admin/src/index.css`.
- Correos: `apps/api/src/modules/email/email.service.ts`.

Pendiente: modo oscuro, y los íconos / splash / pines del mapa (son imágenes y conservan el color anterior).
