// Funções globais do sistema PMESP

// Auto-dismiss de alerts após 5 segundos
document.addEventListener('DOMContentLoaded', function () {
    const alerts = document.querySelectorAll('.alert-dismissible');
    alerts.forEach(function (alert) {
        setTimeout(function () {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });
});

// Confirmação antes de ações destrutivas
function confirmarAcao(mensagem) {
    return confirm(mensagem || 'Tem certeza que deseja realizar esta ação?');
}

// Formatar inputs em tempo real
function formatarMaiusculas(input) {
    input.value = input.value.toUpperCase();
}

// Máscara de RE (apenas números, 6 dígitos)
function mascaraRE(input) {
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
}

// Prevenir submit duplo de formulários
document.addEventListener('DOMContentLoaded', function () {
    const forms = document.querySelectorAll('form');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn && !submitBtn.disabled) {
                submitBtn.disabled = true;
                submitBtn.classList.add('loading');

                // Re-habilitar após 5 segundos (caso haja erro)
                setTimeout(function () {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                }, 5000);
            }
        });
    });
});

// Função para copiar texto
function copiarTexto(texto) {
    navigator.clipboard.writeText(texto).then(function () {
        alert('Copiado para área de transferência!');
    }, function () {
        alert('Erro ao copiar');
    });
}

// Validação de formulários Bootstrap
(function () {
    'use strict';

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation');

    // Loop over them and prevent submission
    Array.prototype.slice.call(forms).forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');
        }, false);
    });
})();

// Tooltip Bootstrap (se necessário no futuro)
document.addEventListener('DOMContentLoaded', function () {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Log de erros (em produção, enviar para servidor)
window.addEventListener('error', function (e) {
    console.error('Erro capturado:', e.message, e.filename, e.lineno);
    // TODO: Enviar para servidor em produção
});

// Prevenir navegação acidental com formulário preenchido
let formModified = false;

document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(function (input) {
        input.addEventListener('change', function () {
            formModified = true;
        });
    });

    document.querySelectorAll('form').forEach(function (form) {
        form.addEventListener('submit', function () {
            formModified = false;
        });
    });
});

window.addEventListener('beforeunload', function (e) {
    if (formModified) {
        e.preventDefault();
        e.returnValue = '';
    }
});