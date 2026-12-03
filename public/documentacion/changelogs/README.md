# Changelogs de Freemings

> Un registro por **carril** y por **día**. No sustituye al roadmap del elemento: lo alimenta y lo cierra.

## 1. Estructura

```
docs/taller/documentacion/changelogs/
  README.md
  indice-diario.md
  general/YYYY-MM-DD.md
  diseno/YYYY-MM-DD.md
  deuda/YYYY-MM-DD.md
  contenido/YYYY-MM-DD.md
  publicacion/YYYY-MM-DD.md
```

- **Un archivo por carril y fecha** (`YYYY-MM-DD`, fecha local).
- Si hay varias sesiones el mismo día, se añaden al mismo archivo con un encabezado de sesión.
- `general` es para cambios de repositorio o documentación que no pertenecen a un carril.
- No se crean carpetas vacías: la primera entrada de un carril crea su carpeta.

## 2. Cuándo se escribe

- Al cerrar una rebanada de diseño o una deuda.
- Al terminar una sesión que dejó cambios, aunque la rebanada siga abierta.
- Al tomar una decisión que cambie el roadmap del elemento.
- Al archivar o mover documentación.
- Al crear la primera entrada de un día, se añade su fila al índice diario.

## 3. Regla de oro

**Sin changelog no se cierra nada.** Una rebanada o deuda solo pasa a “Hecho” en el roadmap de
su página cuando tiene:

1. Sus checks ejecutados y anotados.
2. Una entrada en `docs/taller/documentacion/changelogs/<carril>/YYYY-MM-DD.md`.
3. Su fila en el [índice diario](indice-diario.md).
4. El roadmap del elemento actualizado (estado, checklist y enlaces).

## 4. Plantilla

```markdown
# 2026-11-29 · Diseño

> Rebanada: D1 · Kit de identidad · **cerrada**
> Preview local: `bun run dev` abre el juego en `/`.

## Hecho
- ...

## Checks
- [x] ...
- [ ] ...   ← si queda uno abierto, la rebanada NO está cerrada

## Decisiones
- ...

## Pendiente / siguiente
- ...
```

Para deuda se usa el mismo formato con `T1`, `T2`… y su check de cierre.

## 5. Reglas de escritura

- Se escribe en pasado y en concreto: qué cambió, dónde y con qué resultado.
- Los checks llevan el número o la evidencia (test, medición, preview).
- No se reescribe la historia: una corrección se añade como entrada o nota nueva.
- No se copian secretos, tokens ni rutas personales.
- Si una rebanada se aplaza, se anota el motivo y a qué carril vuelve.

## 6. Índices

- **Diario, todos los carriles:** [índice-diario.md](indice-diario.md). Es la vista de un
  vistazo y se actualiza al crear o cerrar una entrada.
- **Por carril:** cada carpeta conserva sus archivos `YYYY-MM-DD.md`; no hay índice aparte.
