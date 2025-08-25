import { PrinterStatus, PrinterSettings, PrintJob, SystemStats, ChartData, TimelineData } from '../types';

export const printerStatus: PrinterStatus = {
  status: 'online',
  jobsCompleted: 128,
  jobsPending: 3,
  paperLevel: 72,
  ribbonLevel: 85,
  lastPrintTime: '2025-08-25T15:30:22'
};

export const printerSettings: PrinterSettings = {
  resolution: '300dpi',
  darkness: 7,
  speed: 150,
  autoCalibration: true,
  orientation: 'landscape'
};

export const recentJobs: PrintJob[] = [
  {
    id: 'job-001',
    plateNumber: 'AB-123-CD',
    status: 'completed',
    createdAt: '2025-08-25T14:30:00',
    completedAt: '2025-08-25T14:32:15',
    type: 'standard'
  },
  {
    id: 'job-002',
    plateNumber: 'XY-456-ZW',
    status: 'printing',
    createdAt: '2025-08-25T15:25:10',
    type: 'custom'
  },
  {
    id: 'job-003',
    plateNumber: 'EF-789-GH',
    status: 'pending',
    createdAt: '2025-08-25T15:27:35',
    type: 'standard'
  },
  {
    id: 'job-004',
    plateNumber: 'IJ-012-KL',
    status: 'pending',
    createdAt: '2025-08-25T15:28:40',
    type: 'temporary'
  },
  {
    id: 'job-005',
    plateNumber: 'MN-345-OP',
    status: 'error',
    createdAt: '2025-08-25T15:10:05',
    errorMessage: 'Papier coincé',
    type: 'standard'
  }
];

export const systemStats: SystemStats = {
  cpuUsage: 23,
  memoryUsage: 41,
  storageUsage: 37,
  uptime: '3j 8h 45m',
  firmwareVersion: 'v2.3.1',
  lastUpdate: '2025-08-20T09:15:00'
};

export const resourceUsageData: ChartData[] = [
  { name: 'Lun', value: 34 },
  { name: 'Mar', value: 45 },
  { name: 'Mer', value: 31 },
  { name: 'Jeu', value: 38 },
  { name: 'Ven', value: 52 },
  { name: 'Sam', value: 25 },
  { name: 'Dim', value: 18 }
];

export const printingTimelineData: TimelineData[] = [
  { date: '20/08', prints: 24, errors: 1 },
  { date: '21/08', prints: 19, errors: 0 },
  { date: '22/08', prints: 32, errors: 2 },
  { date: '23/08', prints: 28, errors: 1 },
  { date: '24/08', prints: 35, errors: 0 },
  { date: '25/08', prints: 22, errors: 1 }
];

export const plateTypeData: ChartData[] = [
  { name: 'Standard', value: 65 },
  { name: 'Personnalisée', value: 23 },
  { name: 'Temporaire', value: 12 }
];

export const errorTypes: ChartData[] = [
  { name: 'Papier', value: 42 },
  { name: 'Ruban', value: 28 },
  { name: 'Connexion', value: 18 },
  { name: 'Surchauffe', value: 12 }
];

export const notifications = [
  {
    id: 1,
    type: 'warning',
    message: 'Niveau de papier bas (< 25%)',
    time: '13:45'
  },
  {
    id: 2,
    type: 'success',
    message: 'Mise à jour du firmware disponible',
    time: '10:20'
  },
  {
    id: 3,
    type: 'error',
    message: 'Erreur de communication avec le clavier KP200+',
    time: 'Hier'
  },
  {
    id: 4,
    type: 'info',
    message: 'Maintenance planifiée dans 3 jours',
    time: 'Hier'
  }
];
