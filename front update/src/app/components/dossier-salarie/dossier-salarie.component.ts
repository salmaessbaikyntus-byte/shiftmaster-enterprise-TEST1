import {
  Component,
  input,
  signal,
  computed,
  inject,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
  DocumentSalarie,
  DocumentType,
  DOCUMENT_TYPE_LABELS,
  ACCEPTED_EXTENSIONS,
  ACCEPTED_UPLOAD_TYPES,
} from '../../models/dossier-salarie.types';
import { DossierSalarieService } from '../../services/dossier-salarie.service';

const TYPES_ORDER: DocumentType[] = ['SANCTIONS', 'AVERTISSEMENTS', 'ADMINISTRATIF'];

@Component({
  selector: 'app-dossier-salarie',
  standalone: true,
  imports: [NgClass],
  templateUrl: './dossier-salarie.component.html',
  styleUrl: './dossier-salarie.component.css',
})
export class DossierSalarieComponent implements OnInit, OnDestroy {
  private readonly dossierService = inject(DossierSalarieService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly route = inject(ActivatedRoute);

  /** ID du salarié (optionnel si fourni par la route via dossier/:employeeId). */
  employeeIdInput = input<string | null>(null);

  /** ID effectif : input > paramètre de route. */
  employeeId = computed(() => {
    const fromInput = this.employeeIdInput();
    if (fromInput) return fromInput;
    return this.route.snapshot.paramMap.get('employeeId') ?? '';
  });

  readonly documents = signal<DocumentSalarie[]>([]);
  readonly uploadInProgress = signal(false);
  readonly uploadError = signal<string | null>(null);
  readonly dragOver = signal(false);
  readonly selectedType = signal<DocumentType>('ADMINISTRATIF');
  readonly previewDoc = signal<DocumentSalarie | null>(null);
  readonly previewUrl = signal<SafeResourceUrl | string | null>(null);
  readonly previewLoading = signal(false);

  readonly typeLabels = DOCUMENT_TYPE_LABELS;
  readonly typesOrder = TYPES_ORDER;
  readonly acceptedExtensions = ACCEPTED_EXTENSIONS;
  readonly acceptedTypes = ACCEPTED_UPLOAD_TYPES;

  readonly documentsByType = computed(() => {
    const list = this.documents();
    const map = new Map<DocumentType, DocumentSalarie[]>();
    for (const t of TYPES_ORDER) map.set(t, []);
    for (const d of list) {
      const arr = map.get(d.documentType);
      if (arr) arr.push(d);
    }
    return map;
  });

  private previewBlobUrl: string | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => {
      const id = this.employeeId();
      if (id) this.loadDocuments();
    });
  }

  ngOnDestroy(): void {
    this.revokePreviewUrl();
  }

  private loadDocuments(): void {
    const id = this.employeeId();
    if (!id) return;
    this.dossierService.getDocuments(id).subscribe((list) => this.documents.set(list));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.uploadFile(file);
    input.value = '';
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file && this.isAcceptedFile(file)) this.uploadFile(file);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver.set(true);
  }

  onDragLeave(): void {
    this.dragOver.set(false);
  }

  setSelectedType(type: DocumentType): void {
    this.selectedType.set(type);
  }

  uploadFile(file: File): void {
    if (!this.isAcceptedFile(file)) {
      this.uploadError.set('Type de fichier non accepté. Utilisez PDF ou image (JPG, PNG, WebP, GIF).');
      return;
    }
    const id = this.employeeId();
    if (!id) {
      this.uploadError.set('Aucun salarié sélectionné.');
      return;
    }
    this.uploadError.set(null);
    this.uploadInProgress.set(true);
    const type = this.selectedType();
    this.dossierService.upload(id, file, type).subscribe({
      next: (doc) => {
        this.documents.update((list) => [...list, doc]);
        this.uploadInProgress.set(false);
      },
      error: (err) => {
        this.uploadError.set(err?.error?.message ?? 'Erreur lors de l\'envoi du document.');
        this.uploadInProgress.set(false);
      },
    });
  }

  openPreview(doc: DocumentSalarie): void {
    const id = this.employeeId();
    if (!id) return;
    this.revokePreviewUrl();
    this.previewDoc.set(doc);
    this.previewLoading.set(true);
    this.previewUrl.set(null);
    this.dossierService.getDocumentBlob(id, doc.id).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        this.previewBlobUrl = url;
        const isPdf = doc.mimeType === 'application/pdf';
        this.previewUrl.set(
          isPdf ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : url
        );
        this.previewLoading.set(false);
      },
      error: () => {
        this.previewLoading.set(false);
        this.uploadError.set('Impossible de charger le document.');
      },
    });
  }

  closePreview(): void {
    this.revokePreviewUrl();
    this.previewDoc.set(null);
    this.previewUrl.set(null);
  }

  private revokePreviewUrl(): void {
    if (this.previewBlobUrl) {
      URL.revokeObjectURL(this.previewBlobUrl);
      this.previewBlobUrl = null;
    }
  }

  isPdf(doc: DocumentSalarie): boolean {
    return doc.mimeType === 'application/pdf';
  }

  private isAcceptedFile(file: File): boolean {
    const accepted = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
    ];
    return accepted.includes(file.type);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  }

  formatDate(iso: string): string {
    try {
      return new Date(iso).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  }
}
