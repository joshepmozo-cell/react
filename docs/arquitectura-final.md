# Arquitectura Final — Módulo 3

## Genéricos
El componente `DataTable<T>` acepta cualquier tipo de dato sin perder
el tipado. Al pasarle `Estudiante[]`, TypeScript sabe exactamente qué
propiedades existen en cada fila, evitando errores en tiempo de ejecución.

## Uniones Discriminadas
`EstadoMatricula` (Módulo 2) garantiza que cada estado tenga solo
las propiedades que le corresponden. Si se añade un nuevo estado,
el compilador obliga a manejarlo en todos los switch.

## Tipo never
Usado en el bloque `default` del switch de `generarReporte()` para
garantizar análisis exhaustivo. Si se añade un estado nuevo a la
unión y no se maneja, TypeScript lanza un error en compilación.

## Tipos de utilidad
`Partial<T>` en el estado de edición permite que el usuario modifique
solo algunos campos sin necesidad de rellenar todos, algo imposible
de expresar de forma segura en JavaScript puro.

## Conclusión
Estos patrones eliminan clases enteras de errores en runtime. En
JavaScript puro acceder a una propiedad inexistente devuelve
`undefined` silenciosamente. Con TypeScript el compilador lo detecta
antes de ejecutar una sola línea.