import fs from 'fs/promises';
import path from 'path';

export async function fileToDataURI(fileName) {
  const filePath = path.join(process.cwd(), 'saved_data', fileName);

  // Lê o arquivo
  const fileBuffer = await fs.readFile(filePath);

  // Descobre o mime type pelo nome
  const ext = path.extname(fileName).toLowerCase();

  const mimeTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain'
  };

  const mimeType = mimeTypes[ext] || 'application/octet-stream';

  // Converte para base64
  const base64 = fileBuffer.toString('base64');

  return `data:${mimeType};base64,${base64}`;
}
