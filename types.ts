
export interface UserInfo {
  fullName: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  gender: 'nam' | 'nu';
  calendarType: 'solar' | 'lunar';
}

export interface PalaceData {
  name: string;
  location: number; // 0-11
  majorStars: string[];
  minorStars: string[];
  element: string;
  description?: string;
}

export interface ChartData {
  userInfo: UserInfo;
  lunarInfo: {
    day: number;
    month: number;
    year: number;
    canChiYear: string;
    canChiMonth: string;
    canChiDay: string;
    element: string;
  };
  palaces: PalaceData[];
}

export interface ReadingContent {
  general: string;
  palaces: Record<string, string>;
  greatPeriods: Record<string, string>;
  smallPeriods: Record<string, string>;
  isPremium: boolean;
}
