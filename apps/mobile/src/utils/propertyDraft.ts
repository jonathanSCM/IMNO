import api from '../services/api';

/** Borrador ya creado en el servidor durante este llenado del formulario. */
export interface PropertyDraft {
  id: string;
  /** Firma de las fotos del último intento de subida. */
  photos: string;
}

// Subir varias fotos con datos móviles tarda mucho más que los 15 s por defecto.
const UPLOAD_TIMEOUT_MS = 120_000;

async function findMainImageId(propertyId: string): Promise<string | null> {
  const { data } = await api.get('/properties/mine');
  const property = data.data.find((p: { id: string }) => p.id === propertyId);
  return property?.property_images?.[0]?.id ?? null;
}

/**
 * Crea el borrador y sube sus fotos. Si un intento anterior falló (sin
 * suscripción, sin verificar el correo, corte de red), reutiliza el mismo
 * borrador: antes cada reintento creaba una propiedad repetida.
 */
export async function saveDraft(
  draftRef: { current: PropertyDraft | null },
  body: Record<string, any>,
  images: { uri: string }[],
  buildFormData: () => FormData | Promise<FormData>,
): Promise<string> {
  const photos = images.map((img) => img.uri).join('|');
  const previous = draftRef.current;
  let id: string;
  let needsUpload = images.length > 0;

  if (previous) {
    id = previous.id;
    // Se manda amenity_ids siempre para que quitar amenidades también se guarde.
    await api.patch(`/properties/${id}`, { ...body, amenity_ids: body.amenity_ids ?? [] });

    let imageId = await findMainImageId(id);
    if (previous.photos === photos && imageId) {
      needsUpload = false;
    } else {
      // Las fotos cambiaron: se borran las anteriores (al borrar la principal,
      // el servidor promueve la siguiente).
      while (imageId) {
        await api.delete(`/properties/${id}/images/${imageId}`);
        imageId = await findMainImageId(id);
      }
    }
  } else {
    const { data: created } = await api.post('/properties', body);
    id = created.id;
  }

  draftRef.current = { id, photos };

  if (needsUpload) {
    await api.post(`/properties/${id}/images`, await buildFormData(), {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: UPLOAD_TIMEOUT_MS,
    });
  }

  return id;
}
