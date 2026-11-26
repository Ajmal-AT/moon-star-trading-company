import { Injectable, computed, inject, signal } from '@angular/core';
import { ContentService } from './content.service';

export interface SearchHit { type: string; title: string; subtitle: string; route: string }

const norm = (s: string) =>
    s.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F]/g, ''); // also ignores Arabic diacritics

@Injectable({ providedIn: 'root' })
export class SearchService {
    private readonly content = inject(ContentService);
    private readonly auto = this.content.page<any>('auto-parts');
    private readonly makes = this.content.page<any>('vehicle-makes');
    private readonly safety = this.content.page<any>('safety-items');
    private readonly branches = this.content.page<any>('branches');

    readonly isOpen = signal(false);
    readonly query = signal('');

    private readonly index = computed<SearchHit[]>(() => [
        ...(this.auto()?.parts ?? []).map((p: any) => ({
            type: 'part', title: p.name, subtitle: `${p.oem} · ${p.make} · ${p.category}`, route: '/auto-spare-parts',
        })),
        ...(this.auto()?.categories ?? []).map((c: any) => ({
            type: 'category', title: c.name, subtitle: c.description, route: '/auto-spare-parts',
        })),
        ...(this.makes()?.makes ?? []).map((m: any) => ({
            type: 'make', title: m.name, subtitle: m.description, route: '/vehicle-makes',
        })),
        ...(this.safety()?.categories ?? []).map((c: any) => ({
            type: 'safety', title: c.name, subtitle: c.description ?? '', route: '/safety-items',
        })),
        ...(this.branches()?.branches ?? []).map((b: any) => ({
            type: 'branch', title: b.name, subtitle: `${b.address} · ${b.phone}`, route: '/branches',
        })),
    ]);

    readonly results = computed(() => {
        const q = norm(this.query().trim());
        if (q.length < 2) return [];
        return this.index().filter(h => norm(`${h.title} ${h.subtitle}`).includes(q)).slice(0, 30);
    });

    open(q = ''): void { this.query.set(q); this.isOpen.set(true); }
    close(): void { this.isOpen.set(false); }
}