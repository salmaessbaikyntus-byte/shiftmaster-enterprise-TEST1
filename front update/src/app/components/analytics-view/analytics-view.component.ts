import { Component, computed, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { KpiCardComponent } from '../shared/kpi-card/kpi-card.component';
import { formatCurrency, formatPercent } from '../../core/utils/utils';

const ROTATION_DATA = [
  { name: 'Matin (06h-14h)', value: 45, color: '#10b981' },
  { name: 'Après-midi (14h-22h)', value: 38, color: '#3b82f6' },
  { name: 'Nuit (22h-06h)', value: 17, color: '#6366f1' },
];

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

@Component({
  selector: 'app-analytics-view',
  standalone: true,
  imports: [NgClass, KpiCardComponent],
  templateUrl: './analytics-view.component.html',
  styleUrl: './analytics-view.component.css',
})
export class AnalyticsViewComponent {
  readonly absenceSimulation = signal(0);
  readonly rotationData = ROTATION_DATA;
  readonly weekdays = WEEKDAYS;
  readonly hours24 = Array.from({ length: 24 }, (_, i) => i);

  readonly metrics = computed(() => {
    const sim = this.absenceSimulation();
    const baseCoverage = 98.4;
    const baseCost = 142500;
    return {
      coverage: Math.max(0, baseCoverage - sim * 1.2),
      cost: baseCost - sim * 800,
      equity: 84,
      compliance: Math.max(0, baseCoverage - sim * 1.2) > 90,
    };
  });

  readonly formatCurrency = formatCurrency;
  readonly formatPercent = formatPercent;

  setAbsenceSimulation(value: number): void {
    this.absenceSimulation.set(value);
  }

  getHeatmapCellClass(val: number): string {
    if (val > 80) return 'heat-high';
    if (val > 60) return 'heat-mid-high';
    if (val > 40) return 'heat-mid';
    if (val > 20) return 'heat-mid-low';
    return 'heat-low';
  }

  getHeatmapVal(dayIdx: number, hourIdx: number): number {
    return ((dayIdx * 24 + hourIdx) * 17 + 31) % 100;
  }

  getRiskMessage(): string {
    const sim = this.absenceSimulation();
    if (sim === 0) return "Aucun risque détecté. Le planning est robuste.";
    if (sim < 10) return "Impact mineur sur la couverture. Pas de violation de règle RH.";
    if (sim < 20) return "Risque de sous-couverture sur les créneaux 14h-16h. Heures supp. à prévoir.";
    return "ALERTE CRITIQUE: Rupture de service probable. Violation de la règle des 10% sur 4 créneaux.";
  }
}
