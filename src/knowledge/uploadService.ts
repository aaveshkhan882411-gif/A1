import { Logger } from '../monitoring/logger';

export interface UploadedFileNode {
  filename: string;
  sizeBytes: number;
  mimeType: string;
  sha256Hex: string;
  status: 'scanned' | 'quarantined' | 'completed';
}

export class UploadService {
  static async simulateFileUpload(
    file: { name: string; size: number; type: string }
  ): Promise<UploadedFileNode> {
    Logger.info(`Upload Service: Analyzing document ingress file: ${file.name}`);
    await new Promise((resolve) => setTimeout(resolve, 400)); // Latency

    // Malware heuristic scanner simulator
    const isDangerous = file.name.endsWith('.exe') || file.name.endsWith('.sh') || file.name.endsWith('.bat');
    const shaHex = 'sha-' + Math.random().toString(16).substring(2, 10);

    const node: UploadedFileNode = {
      filename: file.name,
      sizeBytes: file.size,
      mimeType: file.type || 'application/octet-stream',
      sha256Hex: shaHex,
      status: isDangerous ? 'quarantined' : 'completed',
    };

    if (isDangerous) {
      Logger.warn(`Malware Risk detected! Document quarantined: ${file.name}`);
    } else {
      Logger.info(`Document parsing complete: ${file.name} (SHA-256: ${shaHex})`);
    }

    return node;
  }
}
