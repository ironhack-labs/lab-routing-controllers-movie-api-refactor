1 ¿Por qué es mejor tener el controlador separado de las rutas?

Es mejor porque separa responsabilidades y cada cosa hace una sola cosa, facilitando a demás testear de forma aislada. También porque ahorra líneas de código y facilita la escalabilidad y reutilización del controlador (DRY).

2 Si mañana quisieras cambiar los datos en memoria por una base de datos PostgreSQL, ¿en qué archivo harías el cambio principalmente?

En data/peliculas.js, cambiando los JSON declarados por la integración de la BD.

3 ¿Qué pasaría si en el router tuvieras /:id antes que /:id/resenas? Pruébalo y describe el resultado.

Se obtendría la respuesta relativa en ambas, sin importar el orden de la declaración.