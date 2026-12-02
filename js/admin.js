'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const rowsContainer = document.getElementById('appointmentRows');
  if (!rowsContainer) return;

  const searchInput = document.getElementById('searchInput');
  const sortOrder = document.getElementById('sortOrder');
  const resultCount = document.getElementById('resultCount');
  const adminFeedback = document.getElementById('adminFeedback');
  const statusOptions = ['Chờ xác nhận', 'Đã xác nhận', 'Đã hủy'];

  function updateSummary(appointments) {
    document.getElementById('totalCount').textContent = appointments.length;
    document.getElementById('pendingCount').textContent = appointments.filter((item) => item.status === 'Chờ xác nhận').length;
    document.getElementById('confirmedCount').textContent = appointments.filter((item) => item.status === 'Đã xác nhận').length;
    document.getElementById('cancelledCount').textContent = appointments.filter((item) => item.status === 'Đã hủy').length;
  }

  function createCell(text, className = '') {
    const cell = document.createElement('td');
    cell.textContent = text ?? '';
    if (className) cell.className = className;
    return cell;
  }

  function createStatusSelect(appointment) {
    const select = document.createElement('select');
    select.className = `status-select ${getStatusClass(appointment.status)}`;
    select.setAttribute('aria-label', `Trạng thái lịch hẹn ${appointment.code}`);
    statusOptions.forEach((status) => {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = status;
      option.selected = status === appointment.status;
      select.appendChild(option);
    });
    select.addEventListener('change', () => updateAppointmentStatus(appointment.code, select.value));
    return select;
  }

  function getStatusClass(status) {
    if (status === 'Đã xác nhận') return 'status-confirmed';
    if (status === 'Đã hủy') return 'status-cancelled';
    return 'status-pending';
  }

  function updateAppointmentStatus(code, newStatus) {
    if (!statusOptions.includes(newStatus)) return;
    const appointments = getAppointments();
    const target = appointments.find((item) => item.code === code);
    if (!target) {
      adminFeedback.textContent = 'Không tìm thấy lịch hẹn cần cập nhật.';
      return;
    }
    target.status = newStatus;
    target.updatedAt = new Date().toISOString();
    if (!saveAppointments(appointments)) {
      adminFeedback.textContent = 'Không thể cập nhật LocalStorage. Vui lòng thử lại.';
      return;
    }
    adminFeedback.textContent = `Đã cập nhật ${code} thành “${newStatus}”.`;
    renderAppointments();
  }

  function getFilteredAndSortedAppointments() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const direction = sortOrder.value;
    const appointments = getAppointments().filter((item) => {
      const phone = String(item.phone || '').toLowerCase();
      const code = String(item.code || '').toLowerCase();
      return !searchTerm || phone.includes(searchTerm) || code.includes(searchTerm);
    });

    appointments.sort((first, second) => {
      const firstDate = new Date(`${first.date}T${first.time || '00:00'}:00`).getTime();
      const secondDate = new Date(`${second.date}T${second.time || '00:00'}:00`).getTime();
      return direction === 'asc' ? firstDate - secondDate : secondDate - firstDate;
    });
    return appointments;
  }

  function renderAppointments() {
    const allAppointments = getAppointments();
    const visibleAppointments = getFilteredAndSortedAppointments();
    updateSummary(allAppointments);
    rowsContainer.replaceChildren();

    if (visibleAppointments.length === 0) {
      const row = document.createElement('tr');
      row.className = 'empty-row';
      const cell = document.createElement('td');
      cell.colSpan = 6;
      cell.textContent = allAppointments.length === 0
        ? 'Chưa có lịch hẹn nào. Hãy tạo lịch hẹn tại giao diện Đặt lịch khám.'
        : 'Không tìm thấy lịch hẹn phù hợp với nội dung tìm kiếm.';
      row.appendChild(cell);
      rowsContainer.appendChild(row);
    } else {
      visibleAppointments.forEach((appointment) => {
        const row = document.createElement('tr');
        const codeCell = createCell(appointment.code, 'code-cell');
        const nameCell = createCell(appointment.fullName, 'name-cell');
        const phoneCell = createCell(appointment.phone);
        const departmentCell = createCell(appointment.department);
        const dateCell = createCell(`${formatDateForDisplay(appointment.date)} · ${appointment.time}`, 'date-cell');
        const statusCell = document.createElement('td');
        statusCell.appendChild(createStatusSelect(appointment));
        row.append(codeCell, nameCell, phoneCell, departmentCell, dateCell, statusCell);
        rowsContainer.appendChild(row);
      });
    }

    resultCount.textContent = `Hiển thị ${visibleAppointments.length} / ${allAppointments.length} lịch hẹn`;
  }

  searchInput.addEventListener('input', renderAppointments);
  sortOrder.addEventListener('change', renderAppointments);
  window.addEventListener('storage', renderAppointments);
  renderAppointments();
});
