# Modelos 3D

Coloca tu archivo de modelo 3D aquí (`.glb` o `.gltf`)

## Instrucciones:

1. Agrega tu archivo `model.glb` en esta carpeta
2. El componente Three3DModel cargará automáticamente el modelo
3. El modelo será:
   - Manipulable (arrastra con el mouse para girar 360°)
   - Animado en loop con rotación easeInBack
   - Iluminado con luces cyan y púrpura

## Ejemplo de estructura:
```
public/
  models/
    model.glb (tu archivo aquí)
```

El componente intentará cargar `/models/model.glb`. Si no lo encuentra, mostrará un cubo como fallback.
