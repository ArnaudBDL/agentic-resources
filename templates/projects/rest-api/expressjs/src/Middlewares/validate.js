'use strict';

// Fabrique de middleware de validation par schéma.
// Usage : router.post('/', validate(createResourceSchema), controller)
//         router.get('/', validate(listQuerySchema, 'query'), controller)
//
// Le schéma peut exposer `safeParse(data)` (retourne
// { success, data, error }), `validate(data)` (retourne
// { value, error }), ou être une fonction (data) => ({ value, errors }).
// Adapter à la bibliothèque retenue au cadrage. En cas d'échec :
// rejet 400 structuré, au format d'erreur stable. En cas de
// succès, les données validées remplacent les données brutes.

function runSchema(schema, data) {
  if (typeof schema === 'function') {
    const { value, errors } = schema(data);
    return errors && errors.length
      ? { ok: false, details: errors }
      : { ok: true, value };
  }
  if (typeof schema.safeParse === 'function') {
    const result = schema.safeParse(data);
    return result.success
      ? { ok: true, value: result.data }
      : { ok: false, details: result.error.issues || result.error.errors };
  }
  if (typeof schema.validate === 'function') {
    const { value, error } = schema.validate(data);
    return error
      ? { ok: false, details: error.details || [{ message: error.message }] }
      : { ok: true, value };
  }
  throw new Error('Schéma de validation non reconnu.');
}

function validate(schema, source = 'body') {
  return (req, res, next) => {
    const result = runSchema(schema, req[source]);

    if (!result.ok) {
      const err = new Error('Données invalides.');
      err.status = 400;
      err.code = 'VALIDATION_ERROR';
      err.details = (result.details || []).map((d) => ({
        field: Array.isArray(d.path) ? d.path.join('.') : d.field,
        message: d.message,
      }));
      return next(err);
    }

    req[source] = result.value;
    return next();
  };
}

module.exports = validate;
