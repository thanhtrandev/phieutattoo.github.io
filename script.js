const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Mở menu' : 'Đóng menu');
  nav?.classList.toggle('is-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Mở menu');
    nav.classList.remove('is-open');
  });
});

document.querySelectorAll('.filter-button').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.work-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const bookingForm = document.querySelector('#booking-form');
bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const subject = `Đặt lịch xăm — ${formData.get('name')}`;
  const body = [
    `Tên: ${formData.get('name')}`,
    `Email liên hệ: ${formData.get('email')}`,
    `Ngày/khung giờ mong muốn: ${formData.get('preferredTime') || '(chưa chọn)'}`,
    `Phong cách: ${formData.get('style')}`,
    '',
    'Ý tưởng / lời nhắn:',
    formData.get('idea') || '(chưa ghi)',
  ].join('\n');
  const note = document.querySelector('#form-note');
  if (note) note.textContent = 'Ứng dụng email sẽ mở thư gửi đến tranhuuthanh1901@gmail.com. Bạn kiểm tra nội dung rồi bấm Gửi để hoàn tất.';
  window.location.href = `mailto:tranhuuthanh1901@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
