###  ¿Por qué es mejor tener el controlador separado de las rutas?

Porque si no, el archivo de rutas se convierte en un cajón desastre donde acabas mezclando todo.
Separándolo, las rutas solo dicen "qué endpoint existe" y el controlador se encarga de "qué hace ese endpoint".

### Si mañana quisieras cambiar los datos en memoria por una base de datos PostgreSQL, ¿en qué archivo harías el cambio principalmente?

La idea es que el cambio se haría sobre todo en el archivo de datos (src/data/peliculas.js).

Ahora mismo ahí es donde se simula la “base de datos”, así que si lo sustituyes por PostgreSQL, cambiarías esa parte por las consultas reales.

Lo bueno es que ni rutas ni controladores tendrían que tocarse casi nada.


### ¿Qué pasaría si en el router tuvieras /:id antes que /:id/resenas?

Aquí Express se lía un poco.

Si pones primero /:id, cualquier cosa que venga después de /peliculas/ se lo va a tragar como si fuera un id.

O sea, que cuando intentes ir a /peliculas/1/resenas, en realidad lo interpretaría como:

id = "1" y lo de reseñas ya ni lo procesa como ruta correcta. Y el resultado seria que la ruta deja de funcionar.