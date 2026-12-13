{
  "name": "Haushaltsbuch – Pixel Edition",
  "short_name": "Haushaltsbuch",
  "description": "Offline-Haushaltsbuch mit Kamera-OCR & PDF-Bon-Erkennung",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#0b0f0e",
  "theme_color": "#0f1412",
  "icons": [
    {
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20512%22%3E%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%22112%22%20fill%3D%22%23111715%22%2F%3E%3Crect%20x%3D%2244%22%20y%3D%2244%22%20width%3D%22424%22%20height%3D%22424%22%20rx%3D%2288%22%20fill%3D%22%2319211e%22%20stroke%3D%22%234fd19e%22%20stroke-width%3D%2216%22%2F%3E%3Cpath%20d%3D%22M352%20176v-48a16%2016%200%200%200-16-16H144a32%2032%200%200%200%200%2064h224a16%2016%200%200%201%2016%2016v64h-48a32%2032%200%200%200%200%2064h48a16%2016%200%200%200%2016-16v-32a16%2016%200%200%200-16-16%22%20fill%3D%22none%22%20stroke%3D%22%237be4b8%22%20stroke-width%3D%2226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M112%20144v224a32%2032%200%200%200%2032%2032h224a16%2016%200%200%200%2016-16v-64%22%20fill%3D%22none%22%20stroke%3D%22%237be4b8%22%20stroke-width%3D%2226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
      "sizes": "192x192 512x512",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ],
  "share_target": {
    "action": "./share-target",
    "method": "POST",
    "enctype": "multipart/form-data",
    "params": {
      "title": "title",
      "text": "text",
      "url": "url",
      "files": [
        {
          "name": "receipt_files",
          "accept": ["image/*", "application/pdf", ".pdf"]
        }
      ]
    }
  }
}