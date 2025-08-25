export interface PrinterStatus {
  status: 'online' | 'offline' | 'error' | 'printing';
  errorMessage?: string;
  jobsCompleted: number;
  jobsPending: number;
  paperLevel: number; // percentage
  ribbonLevel: number; // percentage
  lastPrintTime: string;
}

export interface PrinterSettings {
  resolution: string;
  darkness: number; // 1-10
  speed: number; // mm/s
  autoCalibration: boolean;
  orientation: 'portrait' | 'landscape';
}

export interface PrintJob {
  id: string;
  plateNumber: string;
  status: 'pending' | 'printing' | 'completed' | 'error';
  createdAt: string;
  completedAt?: string;
  errorMessage?: string;
  type: 'standard' | 'custom' | 'temporary';
}

export interface SystemStats {
  cpuUsage: number; // percentage
  memoryUsage: number; // percentage
  storageUsage: number; // percentage
  uptime: string; // formatted string like "2d 5h 30m"
  firmwareVersion: string;
  lastUpdate: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface TimelineData {
  date: string;
  prints: number;
  errors: number;
}
