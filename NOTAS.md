¿Por qué es mejor tener el controlador separado de las rutas?

Para saber donde mirar al separar la ruta de las logicas y tener el código más organizado.

Si mañana quisieras cambiar los datos en memoria por una base de datos PostgreSQL, ¿en qué archivo harías el cambio principalmente?

Haría el cambio en src/data/peliculas.js porque ahí estan todas las operaciones sobre los datos.


¿Qué pasaría si en el router tuvieras /:id antes que /:id/resenas? Pruébalo y describe el resultado.

Lo mismo que ayer cuando hicimos estadisticas e id. la primera que lee es la que usa, así que nunca llegaría a la ruta de reseñas.