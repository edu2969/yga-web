# ACTIONIUM
## Gestión de clientes y proyectos

- Gestiona cartera de clientes
- Proyectos + retorno de inversión + tareas estimado/real + eficiencia -> Kaisen
- Notificaciones pagos, cobros, cotizaciones, bitácoras, resources

Clientes

- SIMEN
- JP - Electric
- SETOP

## Formulario de contacto

Configura las siguientes variables de entorno en `.env.local` y en el entorno de despliegue:

```env
RESEND_API_KEY=reemplazar_por_clave_de_resend
RESEND_FROM_EMAIL=contacto@tu-dominio-verificado.cl
```

El remitente debe pertenecer a un dominio verificado en Resend. Los mensajes se envían a `contacto@yga.cl` y las respuestas se dirigen al email indicado en el formulario. Reinicia el servidor después de cambiar las variables.

La preferencia de cookies se guarda en el almacenamiento local del navegador y puede cambiarse desde el botón «Cookies».