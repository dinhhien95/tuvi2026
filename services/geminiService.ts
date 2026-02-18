
import { GoogleGenAI, Type } from "@google/genai";
import { ChartData } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateReading = async (chartData: ChartData, isPremium: boolean) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = 'gemini-3-flash-preview';

  const prompt = `
    Hãy đóng vai một bậc thầy Tử Vi chuyên nghiệp với hơn 30 năm kinh nghiệm luận giải.
    Dựa trên thông tin lá số sau, hãy tạo bản luận giải chi tiết nhất có thể.
    Họ tên: ${chartData.userInfo.fullName}
    Ngày sinh: ${chartData.userInfo.birthDate}
    Giờ sinh: ${chartData.userInfo.birthTime}
    Giới tính: ${chartData.userInfo.gender}
    Năm âm lịch: ${chartData.lunarInfo.canChiYear}
    Mệnh: ${chartData.lunarInfo.element}

    Yêu cầu nội dung:
    1. Tổng quan vận mệnh (dài 800 chữ).
    2. Chi tiết 12 cung (mỗi cung 1000 chữ): Mệnh, Phụ mẫu, Phúc đức, Điền trạch, Quan lộc, Nô bộc, Thiên di, Tật ách, Tài bạch, Tử tức, Phu thê, Huynh đệ.
    3. Luận giải Đại vận (các giai đoạn 10 năm).
    4. Luận giải Tiểu vận năm nay (năm 2026 - Bính Ngọ).

    Định dạng kết quả trả về là JSON với cấu trúc:
    {
      "general": "Nội dung tổng quan...",
      "palaces": {
        "Mệnh": "Luận giải cung mệnh...",
        "Phụ Mẫu": "...",
        ... (đủ 12 cung)
      },
      "greatPeriods": {
        "13-22": "...",
        "23-32": "...",
        ...
      },
      "smallPeriods": {
        "2026": "...",
        "2027": "..."
      }
    }

    LƯU Ý QUAN TRỌNG:
    - Văn phong huyền bí, sâu sắc, dùng nhiều thuật ngữ chuyên môn Tử Vi Việt Nam.
    - Nội dung phải cực kỳ chi tiết, không hời hợt.
    - ${isPremium ? "Cung cấp TOÀN BỘ nội dung chi tiết nhất." : "Cung cấp tổng quan và preview ngắn cho các mục còn lại."}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
