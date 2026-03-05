import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import {
  ReportCategory,
  ReportStatus,
  ReportType,
  type ReportHistoryItem,
} from '../../models/report.types';

const MOCK_HISTORY: ReportHistoryItem[] = [
  { id: 'REP-001', name: 'Planning Hebdomadaire S10', category: ReportCategory.PLANNING, period: '03/03 - 09/03', author: 'Système', status: ReportStatus.VALID, timestamp: 'Il y a 2h' },
  { id: 'REP-002', name: 'Audit Règle 10% - Février', category: ReportCategory.PERFORMANCE, period: '01/02 - 28/02', author: 'RH Admin', status: ReportStatus.OBSOLETE, timestamp: 'Hier' },
  { id: 'REP-003', name: 'Impact Absences Maladie Q1', category: ReportCategory.STAFF, period: '01/01 - 31/03', author: 'Directeur Op.', status: ReportStatus.VALID, timestamp: 'Il y a 3j' },
  { id: 'REP-004', name: 'Couverture Plateau - Étage 4', category: ReportCategory.PLANNING, period: '02/03', author: 'Système', status: ReportStatus.VALID, timestamp: 'Il y a 4j' },
];

const STEPS = [
  'Collecte des données',
  'Calcul des indicateurs',
  'Mise en forme',
  'Finalisation document',
];

@Component({
  selector: 'app-reporting-view',
  standalone: true,
  imports: [NgClass],
  templateUrl: './reporting-view.component.html',
  styleUrl: './reporting-view.component.css',
})
export class ReportingViewComponent {
  readonly activeDomain = signal<ReportCategory>(ReportCategory.PLANNING);
  readonly isGenerating = signal(false);
  readonly generationStep = signal(0);
  readonly history = MOCK_HISTORY;
  readonly steps = STEPS;
  readonly reportCategories = Object.values(ReportCategory);
  readonly reportTypes = Object.values(ReportType);
  readonly ReportStatus = ReportStatus;

  setActiveDomain(cat: ReportCategory): void {
    this.activeDomain.set(cat);
  }

  handleGenerate(): void {
    this.isGenerating.set(true);
    this.generationStep.set(0);
    let step = 0;
    const interval = setInterval(() => {
      this.generationStep.set(step);
      step++;
      if (step > 3) {
        clearInterval(interval);
        setTimeout(() => this.isGenerating.set(false), 1000);
      }
    }, 800);
  }
}
