'use strict';

// Dùng chung một khóa LocalStorage cho cả giao diện bệnh nhân và quản trị.
const CLINICCARE_STORAGE_KEY = 'cliniccare_appointments_v1';

function getAppointments() {
  try {
    const rawData = localStorage.getItem(CLINICCARE_STORAGE_KEY);
    if (!rawData) return [];
    const parsedData = JSON.parse(rawData);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error('Không thể đọc dữ liệu lịch hẹn:', error);
    return [];
  }
}

function saveAppointments(appointments) {
  try {
    localStorage.setItem(CLINICCARE_STORAGE_KEY, JSON.stringify(appointments));
    return true;
  } catch (error) {
    console.error('Không thể lưu dữ liệu lịch hẹn:', error);
    return false;
  }
}

function formatDateForDisplay(dateValue) {
  if (!dateValue) return '';
  const parts = dateValue.split('-');
  if (parts.length !== 3) return dateValue;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatDateForCode(dateValue) {
  if (!dateValue) return '';
  const [year, month, day] = dateValue.split('-');
  return `${day}${month}${year}`;
}

function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createAppointmentCode(appointmentDate, existingAppointments) {
  const existingCodes = new Set(existingAppointments.map((item) => item.code));
  const datePart = formatDateForCode(appointmentDate);
  let randomPart = '';
  let attempts = 0;

  do {
    const randomArray = new Uint32Array(1);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(randomArray);
      randomPart = String(randomArray[0] % 10000).padStart(4, '0');
    } else {
      randomPart = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
    }
    attempts += 1;
  } while (existingCodes.has(`CC-${randomPart}-${datePart}`) && attempts < 10000);

  const code = `CC-${randomPart}-${datePart}`;
  if (existingCodes.has(code)) {
    throw new Error('Không thể tạo mã lịch hẹn duy nhất. Vui lòng thử lại.');
  }
  return code;
}
