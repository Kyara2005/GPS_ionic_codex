import { Component, NgZone, OnInit } from '@angular/core';
import { registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Geolocation } from '@capacitor/geolocation';
import { LocalNotifications } from '@capacitor/local-notifications';
import {
  BackgroundGeolocationPlugin,
  CallbackError,
  Location,
} from '@capacitor-community/background-geolocation';

const BackgroundGeolocation =
  registerPlugin<BackgroundGeolocationPlugin>('BackgroundGeolocation');

type TrackingStatus = 'detenido' | 'iniciando' | 'activo' | 'error';

interface LocationRecord {
  latitude: number;
  longitude: number;
  accuracy: number;
  speed: number | null;
  altitude: number | null;
  simulated: boolean;
  capturedAt: string;
  appState: 'primer plano' | 'segundo plano';
}

interface EventRecord {
  message: string;
  createdAt: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  status: TrackingStatus = 'detenido';
  watcherId?: string;
  locations: LocationRecord[] = [];
  events: EventRecord[] = [];
  appInBackground = false;
  lastError = '';

  private readonly locationsKey = 'gps-background-locations';
  private readonly eventsKey = 'gps-background-events';

  constructor(private readonly zone: NgZone) {}

  ngOnInit(): void {
    this.locations = this.readStorage<LocationRecord[]>(this.locationsKey, []);
    this.events = this.readStorage<EventRecord[]>(this.eventsKey, []);
    this.registerAppStateListener();
  }

  get lastLocation(): LocationRecord | undefined {
    return this.locations[0];
  }

  get backgroundCount(): number {
    return this.locations.filter((location) => location.appState === 'segundo plano').length;
  }

  get foregroundCount(): number {
    return this.locations.filter((location) => location.appState === 'primer plano').length;
  }

  async startTracking(): Promise<void> {
    if (this.status === 'activo' || this.status === 'iniciando') {
      return;
    }

    this.status = 'iniciando';
    this.lastError = '';

    try {
      await this.requestRuntimePermissions();

      this.watcherId = await BackgroundGeolocation.addWatcher(
        {
          backgroundTitle: 'Rastreo GPS activo',
          backgroundMessage: 'Registrando ubicaciones en segundo plano',
          requestPermissions: true,
          stale: false,
          distanceFilter: 10,
        },
        (location?: Location, error?: CallbackError) => {
          this.zone.run(() => this.handleLocationUpdate(location, error));
        },
      );

      this.status = 'activo';
      this.addEvent('Rastreo iniciado');
    } catch (error) {
      this.status = 'error';
      this.lastError = this.formatError(error);
      this.addEvent(`Error al iniciar: ${this.lastError}`);
    }
  }

  async stopTracking(): Promise<void> {
    if (!this.watcherId) {
      this.status = 'detenido';
      return;
    }

    try {
      await BackgroundGeolocation.removeWatcher({ id: this.watcherId });
      this.addEvent('Rastreo detenido');
    } catch (error) {
      this.lastError = this.formatError(error);
      this.addEvent(`Error al detener: ${this.lastError}`);
    } finally {
      this.watcherId = undefined;
      this.status = 'detenido';
    }
  }

  clearLog(): void {
    this.locations = [];
    this.events = [];
    localStorage.removeItem(this.locationsKey);
    localStorage.removeItem(this.eventsKey);
    this.addEvent('Registro limpiado');
  }

  async openSettings(): Promise<void> {
    await BackgroundGeolocation.openSettings();
  }

  private async requestRuntimePermissions(): Promise<void> {
    await Geolocation.requestPermissions({
      permissions: ['location', 'coarseLocation'],
    });

    const notificationPermissions = await LocalNotifications.checkPermissions();
    if (notificationPermissions.display !== 'granted') {
      await LocalNotifications.requestPermissions();
    }
  }

  private handleLocationUpdate(location?: Location, error?: CallbackError): void {
    if (error) {
      this.status = 'error';
      this.lastError = `${error.code ?? 'GPS'}: ${error.message}`;
      this.addEvent(`Error GPS: ${this.lastError}`);
      return;
    }

    if (!location) {
      return;
    }

    const record: LocationRecord = {
      latitude: location.latitude,
      longitude: location.longitude,
      accuracy: Math.round(location.accuracy),
      speed: location.speed,
      altitude: location.altitude,
      simulated: location.simulated,
      capturedAt: new Date(location.time ?? Date.now()).toISOString(),
      appState: this.appInBackground ? 'segundo plano' : 'primer plano',
    };

    this.locations = [record, ...this.locations].slice(0, 200);
    localStorage.setItem(this.locationsKey, JSON.stringify(this.locations));
  }

  private registerAppStateListener(): void {
    App.addListener('appStateChange', ({ isActive }) => {
      this.zone.run(() => {
        this.appInBackground = !isActive;
        this.addEvent(isActive ? 'App volvió a primer plano' : 'App minimizada');
      });
    });
  }

  private addEvent(message: string): void {
    this.events = [{ message, createdAt: new Date().toISOString() }, ...this.events].slice(0, 50);
    localStorage.setItem(this.eventsKey, JSON.stringify(this.events));
  }

  private readStorage<T>(key: string, fallback: T): T {
    const rawValue = localStorage.getItem(key);
    if (!rawValue) {
      return fallback;
    }

    try {
      return JSON.parse(rawValue) as T;
    } catch {
      return fallback;
    }
  }

  private formatError(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return String(error);
  }
}
