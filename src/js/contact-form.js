// Handles the contact form without reloading the page and shows a confirmation.
const contactFormRef = document.querySelector('.js-contact-form');
const formStatusRef = document.querySelector('.js-form-status');

contactFormRef &&
  contactFormRef.addEventListener('submit', event => {
    event.preventDefault();
    const name = contactFormRef.elements['user-name'].value.trim();

    contactFormRef.reset();
    if (formStatusRef) {
      formStatusRef.textContent = `Thank you${
        name ? `, ${name}` : ''
      }! We'll get back to you shortly.`;
      setTimeout(() => {
        formStatusRef.textContent = '';
      }, 6000);
    }
  });
