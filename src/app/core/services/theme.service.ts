import { Injectable, effect, signal } from '@angular/core';
import { readStorage, writeStorage } from '../storage';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    readonly theme = signal<'light' | 'dark'>(readStorage('ms.theme', 'light'));

    constructor() {
        effect(() => {
            document.documentElement.dataset['theme'] = this.theme();
            writeStorage('ms.theme', this.theme());
        });
    }

    toggle(): void {
        this.theme.update(t => (t === 'light' ? 'dark' : 'light'));
    }
}