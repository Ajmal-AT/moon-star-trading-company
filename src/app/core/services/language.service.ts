import { Injectable, computed, effect, signal } from '@angular/core';
import { readStorage, writeStorage } from '../storage';

export type Lang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
    readonly lang = signal<Lang>(readStorage<Lang>('ms.lang', 'en'));
    readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
    readonly toggleLabel = computed(() => (this.lang() === 'en' ? 'العربية' : 'English'));

    constructor() {
        effect(() => {
            document.documentElement.lang = this.lang();
            document.documentElement.dir = this.dir();
            writeStorage('ms.lang', this.lang());
        });
    }

    toggle(): void {
        this.lang.update(l => (l === 'en' ? 'ar' : 'en'));
    }
}