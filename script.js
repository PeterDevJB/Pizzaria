// Aguarda o DOM estar completamente carregado antes de rodar o script
document.addEventListener("DOMContentLoaded", function() {

    // 1. Funcionalidade: Smooth Scroll (Rolagem Suave)
    
    // Seleciona todos os links de navegação que apontam para âncoras (#)
    const navLinks = document.querySelectorAll('#navbar a[href^="#"]');
    // Seleciona o menu
    const navbar = document.getElementById('navbar');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Previne o comportamento padrão (o "salto" imediato)
            event.preventDefault();

            // Pega o ID da seção de destino (ex: "#pizzas")
            const targetId = this.getAttribute('href');
            
            // Seleciona o elemento de destino
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                
                // --- INÍCIO DA ATUALIZAÇÃO ---
                
                // Pega a altura exata do menu de navegação
                const navbarHeight = navbar.offsetHeight;

                // Calcula a posição de destino:
                // Pega a posição do topo da seção na página (offsetTop)
                // e subtrai a altura do menu para que a rolagem pare antes.
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Rola suavemente para a posição calculada
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // --- FIM DA ATUALIZAÇÃO ---
                // (O código antigo com 'scrollIntoView' foi removido)
            }
        });
    });


    // 2. Funcionalidade Bônus: Deixar o menu de navegação um pouco menor ao rolar
    // (Esta parte continua a mesma)
    
    // Armazena a posição original do menu
    const stickyPos = navbar.offsetTop; 

    window.addEventListener('scroll', function() {
        // Adiciona uma classe "scrolled" quando o scroll passa da posição original
        if (window.pageYOffset > stickyPos) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

});