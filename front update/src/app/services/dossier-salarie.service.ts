import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import type { DocumentSalarie, DocumentType } from '../models/dossier-salarie.types';

/** Base URL du Employee Service .NET - à configurer selon l'environnement */
const EMPLOYEE_API_BASE = '/api/employees';

@Injectable({ providedIn: 'root' })
export class DossierSalarieService {
  private readonly http = inject(HttpClient);

  /**
   * Envoie un fichier (PDF ou image) vers le backend .NET.
   * Endpoint attendu : POST /api/employees/{employeeId}/documents
   * Body : multipart/form-data avec 'file' et 'documentType'
   */
  upload(employeeId: string, file: File, documentType: DocumentType): Observable<DocumentSalarie> {
    const formData = new FormData();
    formData.append('file', file, file.name);
    formData.append('documentType', documentType);

    return this.http
      .post<DocumentSalarie>(`${EMPLOYEE_API_BASE}/${employeeId}/documents`, formData)
      .pipe(
        catchError((err) => {
          console.error('DossierSalarieService.upload', err);
          throw err;
        })
      );
  }

  /**
   * Récupère la liste des documents d'un salarié, classés par type.
   * Endpoint attendu : GET /api/employees/{employeeId}/documents
   */
  getDocuments(employeeId: string): Observable<DocumentSalarie[]> {
    return this.http
      .get<DocumentSalarie[]>(`${EMPLOYEE_API_BASE}/${employeeId}/documents`)
      .pipe(
        catchError((err) => {
          console.error('DossierSalarieService.getDocuments', err);
          return of([]);
        })
      );
  }

  /**
   * Récupère l'URL de téléchargement / prévisualisation d'un document.
   * Endpoint attendu : GET /api/employees/{employeeId}/documents/{documentId}/file
   */
  getDocumentFileUrl(employeeId: string, documentId: string): string {
    return `${EMPLOYEE_API_BASE}/${employeeId}/documents/${documentId}/file`;
  }

  /**
   * Charge le blob du document pour prévisualisation (évite les soucis CORS avec l'URL directe).
   */
  getDocumentBlob(employeeId: string, documentId: string): Observable<Blob> {
    return this.http.get(
      `${EMPLOYEE_API_BASE}/${employeeId}/documents/${documentId}/file`,
      { responseType: 'blob' }
    ).pipe(
      catchError((err) => {
        console.error('DossierSalarieService.getDocumentBlob', err);
        throw err;
      })
    );
  }

  /**
   * Supprime un document.
   * Endpoint attendu : DELETE /api/employees/{employeeId}/documents/{documentId}
   */
  delete(employeeId: string, documentId: string): Observable<void> {
    return this.http
      .delete<void>(`${EMPLOYEE_API_BASE}/${employeeId}/documents/${documentId}`)
      .pipe(
        catchError((err) => {
          console.error('DossierSalarieService.delete', err);
          throw err;
        })
      );
  }
}
