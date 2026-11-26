export function readStorage<T>(key: string, fallback: T): T {
    try {
        if (typeof localStorage === 'undefined') {
            return fallback;
        }

        const value = localStorage.getItem(key);

        if (value === null) {
            return fallback;
        }

        return JSON.parse(value) as T;
    } catch (error) {
        console.error(`Error reading storage key "${key}":`, error);
        return fallback;
    }
}

export function writeStorage<T>(key: string, value: T): void {
    try {
        if (typeof localStorage === 'undefined') {
            return;
        }

        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error writing storage key "${key}":`, error);
    }
}

export function removeStorage(key: string): void {
    try {
        if (typeof localStorage === 'undefined') {
            return;
        }

        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error removing storage key "${key}":`, error);
    }
}