document.getElementById('check').addEventListener('click', () => {
  const text = document.getElementById('msg').value.toLowerCase();
  const out = document.getElementById('result');
  if (!text.trim()) { out.textContent = 'Mudhalla message-ah paste pannunga.'; return; }
  const risky = /otp|kyc|lottery|prize|urgent|password|blocked|http/.test(text);
  out.textContent = risky
    ? 'Sandhegamaana vaarthaigal irukku. Click pannaadheenga, reply pannaadheenga.'
    : 'Theriyura warning vaarthai illa. Aanaalum safe nu urudhi illa.';
});
