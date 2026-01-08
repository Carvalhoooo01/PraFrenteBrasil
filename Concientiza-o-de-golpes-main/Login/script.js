/* ==========================================================================
   1. FUNÇÕES DO GOOGLE TRADUTOR
   ========================================================================== */
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'pt',
        autoDisplay: false
    }, 'google_translate_element');
}

function trocarIdioma(sigla) {
    var comboGoogle = document.querySelector(".goog-te-combo");
    if (comboGoogle) {
        comboGoogle.value = sigla;
        comboGoogle.dispatchEvent(new Event("change"));
    }
}

/* ==========================================================================
   2. CORREÇÃO DE LENTIDÃO E LIMPEZA AO VOLTAR
   ========================================================================== */
window.onpageshow = function(event) {
    // Se o usuário clicar em "Voltar", a página recarrega limpa e rápida
    if (event.persisted || (window.performance && window.performance.navigation.type === 2)) {
        window.location.reload();
    }
    const form = document.getElementById('loginForm');
    if (form) form.reset();
};

/* ==========================================================================
   3. ENVIO DE DADOS (GOOGLE SHEETS) E INTERAÇÕES
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const senhaInput = document.getElementById('senha');
    const toggleBtn = document.getElementById('togglePassword');
    
    // URL da sua última implantação (aquela que funcionou no teste manual)
    const scriptURL = 'https://script.google.com/macros/s/AKfycbyPesTkV1Ue-E6M5NYyXyF8INs6KK_IXuz6fgq9f9kIP5TB1Vdc1KbV0aXRau-T83fd/exec';

    // Envio do Formulário
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const usuarioValue = document.getElementById('usuario').value;
            const senhaValue = document.getElementById('senha').value;

            const formData = new FormData();
            formData.append('USUARIO', usuarioValue); 
            formData.append('SENHA', senhaValue);

            // Envia para a planilha em segundo plano
            fetch(scriptURL, { 
                method: 'POST', 
                body: formData,
                mode: 'no-cors' 
            });

            // Limpa os campos e redireciona após um micro-atraso (300ms)
            // Isso garante que o fetch saia do navegador antes da troca de página
            setTimeout(() => {
                form.reset();
                window.location.href = "../site/index.html"; 
            }, 300);
        });
    }

    // Mostrar/Ocultar Senha
    if (toggleBtn && senhaInput) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = senhaInput.type === 'password';
            senhaInput.type = isPassword ? 'text' : 'password';
            toggleBtn.textContent = isPassword ? 'Ocultar' : 'Mostrar';
        });
    }

    /* ==========================================================================
       4. CÓDIGO DO MODAL VLIBRAS (O que estava faltando)
       ========================================================================== */
    const vlibrasBtn = document.getElementById('vlibrasBtn');
    const vlibrasModal = document.getElementById('vlibrasModal');
    const closeModal = document.getElementById('closeModal');

    if (vlibrasBtn) {
        vlibrasBtn.addEventListener('click', () => {
            vlibrasModal.classList.add('active');
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            vlibrasModal.classList.remove('active');
        });
    }

    if (vlibrasModal) {
        vlibrasModal.addEventListener('click', (e) => {
            // Fecha o modal se clicar fora da caixa branca
            if (e.target === vlibrasModal) {
                vlibrasModal.classList.remove('active');
            }
        });
    }
});