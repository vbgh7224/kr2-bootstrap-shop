// Bootstrap form validation + product preselection for the demo project.
document.addEventListener('DOMContentLoaded', () => {
  const productSelect = document.getElementById('orderProduct');
  const params = new URLSearchParams(window.location.search);
  if (productSelect && params.has('product')) productSelect.value = params.get('product');

  document.querySelectorAll('[data-bs-target="#quickOrder"]').forEach((button) => {
    button.addEventListener('click', () => {
      const select = document.getElementById('quick-product');
      if (select && button.dataset.product) select.value = button.dataset.product;
    });
  });

  document.querySelectorAll('.needs-validation').forEach((form) => {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else if (form.id === 'orderForm') {
        event.preventDefault();
        const success = document.getElementById('successMessage');
        success.classList.remove('d-none');
        success.focus();
        form.reset();
        form.classList.remove('was-validated');
      }
      form.classList.add('was-validated');
    });
  });
});
