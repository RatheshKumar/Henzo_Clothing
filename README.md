# Henzo_Clothing

NEAR FORM — an interactive 3D clothing store demo.

## Run locally

```bash
cd clothing-3d-demo
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add a model

1. Drop a `.glb` file into `public/models/`.
2. Add its product details to `src/data/products.js`, including `modelPath`, `scale`, `position`, `rotation`, and `colorableMeshes`.
3. Add the new model URL to the `MODEL_PATHS` list in `src/components/ProductModel.jsx` so it is preloaded. Choose a procedural `fallback` shape (`box`, `cylinder`, or `sphere`).

Models are automatically centered and fitted to the viewer. Set `colorableMeshes` to `[]` (or omit it) to tint every mesh; provide mesh names to limit tinting to selected meshes. Colors multiply over any base color and texture.

## Find mesh names

Open the browser developer console and switch to the product. The model loader logs every mesh and its material names. Use the exact mesh names in `colorableMeshes`.

## Credits and model licenses

The three model files were supplied with this demo workspace. Their original creators and licenses were not provided. Confirm attribution and usage rights for `tshirt.glb`, `hoodie.glb`, and `cap.glb` before redistributing or publishing the demo.
