import { HttpClient } from '@angular/common/http';
import { Injectable, Signal, WritableSignal, computed, inject, signal } from '@angular/core';
import { LanguageService } from './language.service';

interface PageFile { common?: object; en: object; ar: object }

@Injectable({ providedIn: 'root' })
export class ContentService {
    private readonly http = inject(HttpClient);
    private readonly language = inject(LanguageService);
    private readonly cache = new Map<string, WritableSignal<PageFile | null>>();

    /** Returns the page content in the current language (common + en/ar merged). */
    page<T>(name: string): Signal<T | null> {
        let raw = this.cache.get(name);
        if (!raw) {
            raw = signal<PageFile | null>(null);
            this.cache.set(name, raw);
            const target = raw;
            this.http.get<PageFile>(`data/${name}.json`).subscribe({ next: d => target.set(d) });
        }
        const source = raw;
        return computed(() => {
            const d = source();
            return d ? ({ ...d.common, ...d[this.language.lang()] } as T) : null;
        });
    }
}