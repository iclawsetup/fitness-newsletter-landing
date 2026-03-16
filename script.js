const form = document.getElementById('waitlist-form');
const note = document.getElementById('form-note');

if (form && note) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email')?.value?.trim();

    if (!email) {
      note.textContent = 'Drop your email in and we’ll save your spot.';
      return;
    }

    note.textContent = `Thanks — ${email} is on the waitlist.`;
    form.reset();
  });
}
