import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

export type KpiStatus = 'success' | 'warning' | 'danger' | 'neutral';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './kpi-card.component.html',
  styleUrl: './kpi-card.component.css',
})
export class KpiCardComponent {
  title = input.required<string>();
  value = input.required<string | number>();
  subtitle = input<string>();
  status = input<KpiStatus>('neutral');
  trend = input<{ value: number; isPositive: boolean }>();
  icon = input<string>('');

  readonly statusColors: Record<KpiStatus, string> = {
    success: 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5',
    warning: 'text-amber-500 border-amber-500/20 bg-amber-500/5',
    danger: 'text-rose-500 border-rose-500/20 bg-rose-500/5',
    neutral: 'text-slate-400 border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50',
  };

  statusDotClass(status: KpiStatus): string {
    const colors: Record<KpiStatus, string> = {
      success: 'bg-emerald-500',
      warning: 'bg-amber-500',
      danger: 'bg-rose-500',
      neutral: 'bg-slate-400',
    };
    return colors[status];
  }
}
