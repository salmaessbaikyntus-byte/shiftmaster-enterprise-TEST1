export type DocumentType = 'SANCTIONS' | 'AVERTISSEMENTS' | 'ADMINISTRATIF';

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  SANCTIONS: 'Sanctions',
  AVERTISSEMENTS: 'Avertissements',
  ADMINISTRATIF: 'Documents administratifs',
};

export interface DocumentSalarie {
  id: string;
  fileName: string;
  documentType: DocumentType;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
  /** URL ou blob pour la prévisualisation (après chargement) */
  previewUrl?: string;
}

export interface UploadDocumentRequest {
  employeeId: string;
  file: File;
  documentType: DocumentType;
}

export const ACCEPTED_UPLOAD_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
].join(',');

export const ACCEPTED_EXTENSIONS = '.pdf,.jpg,.jpeg,.png,.webp,.gif';
