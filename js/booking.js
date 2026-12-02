'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;

  const dateInput = document.getElementById('appointmentDate');
  const feedback = document.getElementById('formFeedback');
  const modal = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');
  const generatedCode = document.getElementById('generatedCode');
  const copyCodeButton = document.getElementById('copyCodeButton');
  let latestCode = '';

  dateInput.min = getLocalTodayISO();

  function clearErrors() {
    bookingForm.querySelectorAll('.field-error').forEach((element) => {
      element.textContent = '';
    });
    bookingForm.querySelectorAll('.invalid-field').forEach((element) => {
      element.classList.remove('invalid-field');
    });
    feedback.textContent = '';
    feedback.className = 'form-feedback';
  }

  function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}Error`);
    if (field) field.classList.add('invalid-field');
    if (error) error.textContent = message;
  }

  function validateForm() {
    clearErrors();
    let isValid = true;
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const department = document.getElementById('department').value;
    const appointmentDate = dateInput.value;
    const appointmentTime = document.getElementById('appointmentTime').value;
    const symptoms = document.getElementById('symptoms').value.trim();

    if (!fullName) {
      showFieldError('fullName', 'Vui lòng nhập họ và tên.');
      isValid = false;
    }
    if (!/^0\d{9}$/.test(phone)) {
      showFieldError('phone', 'Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0.');
      isValid = false;
    }
    const emailField = document.getElementById('email');
    if (!email) {
      showFieldError('email', 'Vui lòng nhập email.');
      isValid = false;
    } else if (!emailField.validity.valid) {
      showFieldError('email', 'Vui lòng nhập địa chỉ email hợp lệ.');
      isValid = false;
    }
    if (!department) {
      showFieldError('department', 'Vui lòng chọn khoa khám.');
      isValid = false;
    }
    if (!appointmentDate) {
      showFieldError('appointmentDate', 'Vui lòng chọn ngày khám.');
      isValid = false;
    } else if (appointmentDate < getLocalTodayISO()) {
      showFieldError('appointmentDate', 'Ngày khám không được nằm trong quá khứ.');
      isValid = false;
    }
    if (!appointmentTime) {
      showFieldError('appointmentTime', 'Vui lòng chọn khung giờ khám.');
      isValid = false;
    }
    if (!symptoms) {
      showFieldError('symptoms', 'Vui lòng mô tả triệu chứng hoặc lý do khám.');
      isValid = false;
    }

    return isValid;
  }

  function openSuccessModal(code) {
    latestCode = code;
    generatedCode.textContent = code;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeSuccessModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm()) {
      feedback.textContent = 'Vui lòng kiểm tra lại các thông tin được đánh dấu.';
      feedback.classList.add('feedback-error');
      const firstInvalid = bookingForm.querySelector('.invalid-field');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const existingAppointments = getAppointments();
    const appointmentDate = dateInput.value;
    let code;
    try {
      code = createAppointmentCode(appointmentDate, existingAppointments);
    } catch (error) {
      feedback.textContent = error.message;
      feedback.classList.add('feedback-error');
      return;
    }

    const appointment = {
      code,
      fullName: document.getElementById('fullName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      department: document.getElementById('department').value,
      date: appointmentDate,
      time: document.getElementById('appointmentTime').value,
      symptoms: document.getElementById('symptoms').value.trim(),
      status: 'Chờ xác nhận',
      createdAt: new Date().toISOString()
    };

    const updatedAppointments = [...existingAppointments, appointment];
    if (!saveAppointments(updatedAppointments)) {
      feedback.textContent = 'Không thể lưu lịch hẹn. Vui lòng kiểm tra bộ nhớ trình duyệt và thử lại.';
      feedback.classList.add('feedback-error');
      return;
    }

    bookingForm.reset();
    dateInput.min = getLocalTodayISO();
    clearErrors();
    openSuccessModal(code);
  });

  bookingForm.addEventListener('input', (event) => {
    if (event.target.classList.contains('invalid-field')) {
      event.target.classList.remove('invalid-field');
      const error = document.getElementById(`${event.target.id}Error`);
      if (error) error.textContent = '';
    }
  });
  bookingForm.addEventListener('change', (event) => {
    if (event.target.classList.contains('invalid-field')) {
      event.target.classList.remove('invalid-field');
      const error = document.getElementById(`${event.target.id}Error`);
      if (error) error.textContent = '';
    }
  });

  modalClose.addEventListener('click', closeSuccessModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeSuccessModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeSuccessModal();
  });
  copyCodeButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(latestCode);
      copyCodeButton.textContent = 'Đã sao chép ✓';
    } catch (error) {
      copyCodeButton.textContent = 'Không sao chép được';
    }
  });
});
