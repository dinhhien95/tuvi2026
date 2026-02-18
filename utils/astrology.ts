
import { CAN, CHI, PALACE_NAMES, MAJOR_STARS } from '../constants';
import { UserInfo, ChartData, PalaceData } from '../types';

export const getCanChi = (year: number) => {
  const can = CAN[year % 10];
  const chi = CHI[year % 12];
  return `${can} ${chi}`;
};

export const getElement = (canChi: string) => {
  const elements = ["Kim", "Thủy", "Hỏa", "Thổ", "Mộc"];
  // Mock logic for element based on canChi
  const hash = canChi.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return elements[hash % 5];
};

// Simplified chart generator for UI demo purposes
export const generateChartData = (userInfo: UserInfo): ChartData => {
  const birthDate = new Date(userInfo.birthDate);
  const year = birthDate.getFullYear();
  const canChiYear = getCanChi(year);
  
  // Assign palaces in a mock but deterministic way based on birth details
  const palaces: PalaceData[] = PALACE_NAMES.map((name, index) => {
    const seed = (year + index + birthDate.getMonth()) % 14;
    return {
      name,
      location: index,
      majorStars: [MAJOR_STARS[seed], MAJOR_STARS[(seed + 5) % 14]].filter(s => s),
      minorStars: ["Lộc Tồn", "Thiên Khôi", "Hóa Khoa", "Đà La"].slice(0, (seed % 3) + 1),
      element: getElement(name + seed)
    };
  });

  return {
    userInfo,
    lunarInfo: {
      day: birthDate.getDate(), // Simplified mock
      month: birthDate.getMonth() + 1,
      year: year,
      canChiYear,
      canChiMonth: "Ất Mão",
      canChiDay: "Bính Thân",
      element: getElement(canChiYear)
    },
    palaces
  };
};

export const getSessionId = () => {
  let sessionId = localStorage.getItem('tuvi_session_id');
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2, 10).toUpperCase();
    localStorage.setItem('tuvi_session_id', sessionId);
  }
  return sessionId;
};

export const isPaid = () => {
  return localStorage.getItem('tuvi_is_paid') === 'true';
};
