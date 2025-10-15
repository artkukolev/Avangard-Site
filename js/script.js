// Основной скрипт для сайта ХК Авангард
document.addEventListener('DOMContentLoaded', function() {
    // Фильтрация матчей
    const matchFilters = document.querySelectorAll('.matches__filter');
    const matchList = document.querySelector('.matches__list');
    
    if (matchFilters.length > 0 && matchList) {
        matchFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Убираем активный класс у всех фильтров
                matchFilters.forEach(f => f.classList.remove('matches__filter--active'));
                // Добавляем активный класс текущему фильтру
                this.classList.add('matches__filter--active');
                
                const filterValue = this.getAttribute('data-filter');
                const matches = matchList.querySelectorAll('.match');
                
                matches.forEach(match => {
                    if (filterValue === 'all') {
                        match.style.display = 'flex';
                    } else if (filterValue === 'home' && match.classList.contains('match--home')) {
                        match.style.display = 'flex';
                    } else if (filterValue === 'away' && match.classList.contains('match--away')) {
                        match.style.display = 'flex';
                    } else {
                        match.style.display = 'none';
                    }
                });
            });
        });
    }

    // Фильтрация товаров в магазине
    const shopFilters = document.querySelectorAll('.shop__filter');
    const shopProducts = document.querySelector('.shop__products');
    
    if (shopFilters.length > 0 && shopProducts) {
        shopFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Убираем активный класс у всех фильтров
                shopFilters.forEach(f => f.classList.remove('shop__filter--active'));
                // Добавляем активный класс текущему фильтру
                this.classList.add('shop__filter--active');
                
                const category = this.getAttribute('data-category');
                const products = shopProducts.querySelectorAll('.product');
                
                products.forEach(product => {
                    if (category === 'all' || product.getAttribute('data-category') === category) {
                        product.style.display = 'block';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Обработчик кликов по карточкам матчей
    const matchCards = document.querySelectorAll('.match-card--clickable');
    matchCards.forEach(card => {
        card.addEventListener('click', function() {
            const matchId = this.getAttribute('data-match-id');
            window.location.href = `match-detail.html?id=${matchId}`;
        });
    });

    // Обработчик для карточек игроков
    const playerCards = document.querySelectorAll('.player--clickable');
    playerCards.forEach(card => {
        card.addEventListener('click', function() {
            const playerId = this.getAttribute('data-player-id');
            window.location.href = `player-detail.html?id=${playerId}`;
        });
    });

    // Обработчик для карточек тренеров
    const coachCards = document.querySelectorAll('.coach--clickable');
    coachCards.forEach(card => {
        card.addEventListener('click', function() {
            const coachId = this.getAttribute('data-coach-id');
            window.location.href = `coach-detail.html?id=${coachId}`;
        });
    });

    // Обработчик для кнопок "В корзину" в магазине
    const addToCartButtons = document.querySelectorAll('.product__button');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const product = this.closest('.product');
            const productName = product.querySelector('.product__name').textContent;
            const productPrice = product.querySelector('.product__price').textContent;
            
            // Симуляция добавления в корзину
            addToCart(productName, productPrice);
        });
    });

    // Обработчик для кнопок покупки билетов
    const ticketButtons = document.querySelectorAll('.upcoming-match__button');
    ticketButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const match = this.closest('.upcoming-match');
            const teams = match.querySelector('.upcoming-match__teams').textContent;
            const date = match.querySelector('.upcoming-match__day').textContent + 
                        ' ' + match.querySelector('.upcoming-match__month').textContent;
            
            showTicketModal(teams, date);
        });
    });

    // Обработчик для ссылок новостей
    const newsLinks = document.querySelectorAll('.news-card__link');
    newsLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const newsCard = this.closest('.news-card');
            const newsTitle = newsCard.querySelector('.news-card__title').textContent;
            const newsDate = newsCard.querySelector('.news-card__date').textContent;
            
            showNewsModal(newsTitle, newsDate);
        });
    });

    // Обработчик для формы подписки на рассылку
    const newsletterForm = document.querySelector('.footer__form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('.footer__input');
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                subscribeToNewsletter(email);
                emailInput.value = '';
            } else {
                showNotification('Пожалуйста, введите корректный email адрес', 'error');
            }
        });
    }

    // Обработчик для кнопок действий в герое
    const heroButtons = document.querySelectorAll('.hero__actions .button');
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('Билеты')) {
                e.preventDefault();
                showNotification('Переход к покупке билетов...', 'info');
                setTimeout(() => {
                    window.location.href = 'matches.html';
                }, 1000);
            }
        });
    });

    // Загрузка данных для детальных страниц
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('id');
    
    if (itemId) {
        loadDetailData(itemId);
    }

    // Инициализация анимаций
    initAnimations();

    // Инициализация дополнительных функций
    initCounters();
    initMatchTimers();

    console.log('Сайт ХК Авангард успешно загружен!');
});

// Функция добавления в корзину
function addToCart(productName, productPrice) {
    // Симуляция работы с корзиной
    const cart = JSON.parse(localStorage.getItem('avangard_cart') || '[]');
    
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1,
            id: Date.now()
        });
    }
    
    localStorage.setItem('avangard_cart', JSON.stringify(cart));
    
    // Показать уведомление
    showNotification(`"${productName}" добавлен в корзину!`, 'success');
    
    // Обновить счетчик корзины
    updateCartCounter();
}

// Функция обновления счетчика корзины
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('avangard_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let counter = document.querySelector('.cart-counter');
    if (!counter) {
        counter = document.createElement('span');
        counter.className = 'cart-counter';
        const shopLink = document.querySelector('a[href="shop.html"]');
        if (shopLink) {
            shopLink.appendChild(counter);
        }
    }
    
    if (totalItems > 0) {
        counter.textContent = totalItems;
        counter.style.display = 'inline-flex';
    } else {
        counter.style.display = 'none';
    }
}

// Функция показа модального окна покупки билетов
function showTicketModal(teams, date) {
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal">
                <div class="modal__header">
                    <h3>Покупка билетов</h3>
                    <button class="modal__close">&times;</button>
                </div>
                <div class="modal__content">
                    <p><strong>Матч:</strong> ${teams}</p>
                    <p><strong>Дата:</strong> ${date}</p>
                    <div class="ticket-options">
                        <div class="ticket-option">
                            <label>
                                <input type="radio" name="ticket-type" value="standard" checked>
                                Стандартный билет - 500 ₽
                            </label>
                        </div>
                        <div class="ticket-option">
                            <label>
                                <input type="radio" name="ticket-type" value="vip">
                                VIP билет - 1500 ₽
                            </label>
                        </div>
                        <div class="ticket-option">
                            <label>
                                <input type="radio" name="ticket-type" value="family">
                                Семейный билет (4 чел.) - 1600 ₽
                            </label>
                        </div>
                    </div>
                    <div class="modal__actions">
                        <button class="button button--secondary" id="cancel-ticket">Отмена</button>
                        <button class="button button--primary" id="confirm-ticket">Купить билеты</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const overlay = document.querySelector('.modal-overlay');
    const closeBtn = document.querySelector('.modal__close');
    const cancelBtn = document.getElementById('cancel-ticket');
    const confirmBtn = document.getElementById('confirm-ticket');
    
    const closeModal = () => {
        overlay.remove();
        document.body.style.overflow = '';
    };
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    confirmBtn.addEventListener('click', () => {
        const selectedTicket = document.querySelector('input[name="ticket-type"]:checked').value;
        showNotification('Билеты успешно забронированы! С вами свяжутся для подтверждения.', 'success');
        closeModal();
    });
    
    document.body.style.overflow = 'hidden';
}

// Функция показа модального окна новости
function showNewsModal(title, date) {
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal">
                <div class="modal__header">
                    <h3>${title}</h3>
                    <button class="modal__close">&times;</button>
                </div>
                <div class="modal__content">
                    <p class="news-date">${date}</p>
                    <div class="news-content">
                        <p>Это демонстрационная версия страницы новости. В реальном приложении здесь будет полный текст новости с изображениями и дополнительной информацией.</p>
                        <p>Хоккейный клуб "Авангард" продолжает радовать своих болельщиков яркой игрой и впечатляющими результатами. Следите за обновлениями на нашем официальном сайте!</p>
                    </div>
                    <div class="modal__actions">
                        <button class="button button--primary" id="close-news">Закрыть</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const overlay = document.querySelector('.modal-overlay');
    const closeBtn = document.querySelector('.modal__close');
    const closeNewsBtn = document.getElementById('close-news');
    
    const closeModal = () => {
        overlay.remove();
        document.body.style.overflow = '';
    };
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    closeBtn.addEventListener('click', closeModal);
    closeNewsBtn.addEventListener('click', closeModal);
    
    document.body.style.overflow = 'hidden';
}

// Функция подписки на рассылку
function subscribeToNewsletter(email) {
    // Симуляция отправки на сервер
    setTimeout(() => {
        showNotification('Вы успешно подписались на рассылку новостей!', 'success');
        
        // Сохраняем в localStorage
        const subscribers = JSON.parse(localStorage.getItem('avangard_subscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('avangard_subscribers', JSON.stringify(subscribers));
        }
    }, 1000);
}

// Функция валидации email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Функция показа уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span class="notification__message">${message}</span>
            <button class="notification__close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.classList.add('notification--show');
    }, 100);
    
    // Закрытие по кнопке
    notification.querySelector('.notification__close').addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Автоматическое закрытие
    setTimeout(() => {
        if (notification.parentNode) {
            closeNotification(notification);
        }
    }, 5000);
}

// Функция закрытия уведомления
function closeNotification(notification) {
    notification.classList.remove('notification--show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Функция загрузки данных для детальных страниц
function loadDetailData(id) {
    console.log(`Загрузка данных для ID: ${id}`);
    
    // В реальном приложении здесь будет fetch запрос к API
    // const response = await fetch(`/api/item/${id}`);
    // const data = await response.json();
    // renderDetailPage(data);
    
    // Демо-данные для тестирования
    const demoData = {
        '1': {
            type: 'match',
            title: 'Авангард - СКА',
            date: '15 марта 2024',
            score: '4:2',
            arena: 'Арена Газпром'
        },
        '2': {
            type: 'player',
            name: 'Игорь Бобков',
            number: '35',
            position: 'Вратарь'
        }
    };
    
    if (demoData[id]) {
        renderDetailPage(demoData[id]);
    }
}

// Функция отображения данных на детальной странице
function renderDetailPage(data) {
    // Логика рендеринга данных на странице
    console.log('Рендеринг данных:', data);
}

// Инициализация анимаций
function initAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.match-card, .feature, .player, .coach, .product, .news-card, .upcoming-match, .fact');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Устанавливаем начальные стили для анимации
    const animatedElements = document.querySelectorAll('.match-card, .feature, .player, .coach, .product, .news-card, .upcoming-match, .fact');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Запускаем анимацию при загрузке и скролле
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
}

// Инициализация анимированных счетчиков
function initCounters() {
    const counters = document.querySelectorAll('.stat__number, .fact__number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 30);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Инициализация таймеров до матчей
function initMatchTimers() {
    const upcomingMatches = document.querySelectorAll('.upcoming-match');
    
    upcomingMatches.forEach(match => {
        const dateElement = match.querySelector('.upcoming-match__date');
        const day = match.querySelector('.upcoming-match__day').textContent;
        const month = match.querySelector('.upcoming-match__month').textContent;
        
        // Создаем демо-дату (в реальном приложении брать из данных)
        const matchDate = new Date();
        matchDate.setDate(parseInt(day));
        matchDate.setHours(19, 0, 0, 0);
        
        updateMatchTimer(match, matchDate);
    });
}

// Обновление таймера до матча
function updateMatchTimer(matchElement, matchDate) {
    const now = new Date();
    const timeDiff = matchDate - now;
    
    if (timeDiff > 0) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        let timerText = '';
        if (days > 0) {
            timerText = `Через ${days} дн. ${hours} ч.`;
        } else if (hours > 0) {
            timerText = `Через ${hours} часов`;
        } else {
            timerText = 'Сегодня';
        }
        
        // Добавляем или обновляем таймер
        let timerElement = matchElement.querySelector('.match-timer');
        if (!timerElement) {
            timerElement = document.createElement('div');
            timerElement.className = 'match-timer';
            matchElement.querySelector('.upcoming-match__details').appendChild(timerElement);
        }
        timerElement.textContent = timerText;
        timerElement.style.color = '#FF8C00';
        timerElement.style.fontSize = '0.9rem';
        timerElement.style.fontWeight = '600';
    }
}

// Динамическое обновление времени до ближайшего матча
function updateNextMatchTime() {
    const nextMatchElement = document.querySelector('.match--upcoming');
    if (nextMatchElement) {
        const matchDate = nextMatchElement.querySelector('.match__date');
        // Здесь можно добавить логику для расчета оставшегося времени
        // до ближайшего матча и обновления интерфейса
    }
}

// Обновляем время каждую минуту
setInterval(updateNextMatchTime, 60000);

// Инициализация при загрузке страницы
window.addEventListener('load', function() {
    updateCartCounter();
    
    // Добавляем стили для модальных окон и уведомлений
    const additionalStyles = `
        <style>
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                padding: 20px;
            }
            
            .modal {
                background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
                border-radius: 15px;
                border: 2px solid #FF8C00;
                max-width: 500px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
            }
            
            .modal__header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #333;
            }
            
            .modal__header h3 {
                color: #FF8C00;
                margin: 0;
                font-size: 1.5rem;
            }
            
            .modal__close {
                background: none;
                border: none;
                color: #FF8C00;
                font-size: 2rem;
                cursor: pointer;
                line-height: 1;
            }
            
            .modal__content {
                padding: 1.5rem;
            }
            
            .modal__actions {
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
                margin-top: 2rem;
            }
            
            .ticket-options {
                display: flex;
                flex-direction: column;
                gap: 1rem;
                margin: 1.5rem 0;
            }
            
            .ticket-option label {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                color: #ffffff;
                cursor: pointer;
            }
            
            .ticket-option input[type="radio"] {
                accent-color: #FF8C00;
            }
            
            .news-date {
                color: #FF8C00;
                font-weight: 600;
                margin-bottom: 1rem;
            }
            
            .news-content {
                line-height: 1.6;
                color: #ccc;
            }
            
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
                border: 1px solid;
                border-radius: 8px;
                padding: 1rem;
                max-width: 400px;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                z-index: 10001;
            }
            
            .notification--show {
                transform: translateX(0);
            }
            
            .notification--success {
                border-color: #00ff00;
            }
            
            .notification--error {
                border-color: #ff4444;
            }
            
            .notification--info {
                border-color: #FF8C00;
            }
            
            .notification__content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
            }
            
            .notification__message {
                color: #ffffff;
                flex: 1;
            }
            
            .notification__close {
                background: none;
                border: none;
                color: #FF8C00;
                font-size: 1.2rem;
                cursor: pointer;
                line-height: 1;
            }
            
            .cart-counter {
                display: none;
                align-items: center;
                justify-content: center;
                background: #FF8C00;
                color: #000000;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                font-size: 0.8rem;
                font-weight: bold;
                margin-left: 0.5rem;
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', additionalStyles);
});

// Обработка ошибок
window.addEventListener('error', function(e) {
    console.error('Произошла ошибка:', e.error);
});

// Service Worker для оффлайн-работы (базовый пример)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker зарегистрирован: ', registration);
            })
            .catch(function(registrationError) {
                console.log('Ошибка регистрации ServiceWorker: ', registrationError);
            });
    });
}