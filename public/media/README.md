# Fab Interiors — Media Assets

This folder contains locally stored media assets sourced from the Fab Interiors Instagram account ([@fabinterior_kochi](https://www.instagram.com/fabinterior_kochi/)) for demonstration purposes only.

## Folder Structure

```
media/
├── gallery/       # All Instagram posts (images & videos)
├── hero/          # Hero section background
├── projects/      # Featured project thumbnails
├── instagram/     # Reserved for additional Instagram assets
└── manifest.json  # Media metadata index
```

## Adding New Assets

1. Download new images/videos from the Instagram account
2. Place them in the appropriate subfolder
3. Update `manifest.json` with the new entry:

```json
{
  "id": 14,
  "src": "/media/gallery/ig-14.jpg",
  "type": "image",
  "caption": "Project description",
  "postIndex": 12
}
```

4. Import is automatic via `src/data/media.js`

## Disclaimer

Demo website concept created for presentation purposes only. Images belong to Fab Interiors.
