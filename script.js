document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. Menu Mobile (Abrir e Fechar)
       ========================================= */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        // Alterna a classe 'active' que faz o menu aparecer (veja o CSS)
        navLinks.classList.toggle('active');

        // Alterna o ícone entre "Barras" (Menu) e "X" (Fechar)
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    /* =========================================
       2. Fechar Menu ao Clicar em um Link
       ========================================= */
    // Isso garante que, ao clicar em "Cardápio" no celular, o menu se feche automaticamente
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            }
        });
    });

    /* =========================================
       3. Efeito de Sombra no Header ao Rolar
       ========================================= */
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        // Se a rolagem for maior que 50px, aumenta a sombra para destacar o menu
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        }
    });

  /* =========================================
       4. Lógica do Carrinho de Compras
       ========================================= */
    let cart = [];
    const cartModal = document.getElementById('cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalValue = document.getElementById('cart-total-value');
    const cartCount = document.getElementById('cart-count');
    const whatsappNumber = "5511999999999"; // COLOQUE SEU NÚMERO AQUI (com DDD)

    // Adicionar ao carrinho
    document.querySelectorAll('.btn-icon[data-name]').forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));
            
            cart.push({ name, price });
            updateCart();
            alert(`${name} adicionado ao carrinho!`);
        });
    });

    function updateCart() {
        cartCount.innerText = cart.length;
        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <span>R$ ${item.price.toFixed(2)}</span>
                </div>`;
        });
        cartTotalValue.innerText = `R$ ${total.toFixed(2)}`;
    }

    // Abrir/Fechar Modal
    document.getElementById('cart-btn-floating').addEventListener('click', () => cartModal.style.display = 'flex');
    document.getElementById('close-cart').addEventListener('click', () => cartModal.style.display = 'none');

    // Finalizar no WhatsApp
    document.getElementById('send-whatsapp').addEventListener('click', () => {
        if (cart.length === 0) return alert("Seu carrinho está vazio!");

        let message = "Olá! Gostaria de fazer um pedido:\n\n";
        cart.forEach(item => message += `- ${item.name}: R$ ${item.price.toFixed(2)}\n`);
        message += `\n*Total: ${cartTotalValue.innerText}*`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    });