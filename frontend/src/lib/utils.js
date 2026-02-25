/**
 * 날짜를 "May 20, 2024" 형식으로 변환합니다.
 * @param {Date | string | number} date - Date 객체, 문자열, 혹은 타임스탬프
 * @returns {string} 포맷팅된 날짜 문자열
 */
export function formatDate(date) {
  // 어떤 타입이 들어와도 Date 객체로 변환 (안전장치)
  const d = new Date(date);

  // 변환된 값이 유효한 날짜인지 확인 (선택 사항)
  if (isNaN(d.getTime())) {
    return "Invalid Date";
  }

  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
