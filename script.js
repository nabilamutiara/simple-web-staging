cat > script.js << 'EOF'
document.addEventListener('DOMContentLoaded', () => {
    const envStatus = document.getElementById('env-status');
    const environment = window.ENVIRONMENT || 'development (local)';
    envStatus.textContent = `Environment: ${environment}`;
});

const form = document.getElementById('demo-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    message.textContent = `Terima kasih, ${name}! Form berhasil dikirim (simulasi).`;
    message.style.color = 'green';
    form.reset();
});
EOF