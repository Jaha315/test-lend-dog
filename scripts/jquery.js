$(function() {

    //Сворачивание текста в блоке "Частые вопросы"
    $('.questions-item .closeBtn').on('click', function () {

        const item = $(this).closest('.questions-item');
        const content = item.find('.questions-content-text');

        $(this).toggleClass('active');
        content.slideToggle();

    });
    





    //Функция по смене валют
    const rate = 70; // Курс: 70 рублей за 1 доллар
    
    // Сохраняем оригинальные цены в рублях
    $('.old_price, .new_price').each(function() {
        const $price = $(this);
        const originalText = $price.text();
        const rubAmount = parseInt(originalText.replace(/[^\d]/g, ''));
        
        if (!isNaN(rubAmount)) {
            // Сохраняем рублёвую цену
            $price.data('rub', rubAmount);
            // Рассчитываем и сохраняем долларовую цену
            $price.data('usd', Math.round(rubAmount / rate));
        }
    });
    
    // Показываем рубли по умолчанию
    showRubles();
    
    // Обработчик клика на доллар
    $('.dollar_ruble').on('click', function() {
        if (!$('.dollar_ruble').hasClass('active')) {
            showDollars();
        }
    });
    
    // Обработчик клика на рубли
    $('.btn_ruble').on('click', function() {
        if (!$('.btn_ruble').hasClass('active')) {
            showRubles();
        }
    });
    
    // Функция показа цен в рублях
    function showRubles() {
        $('.btn_ruble').addClass('active');
        $('.dollar_ruble').removeClass('active');
        
        $('.old_price, .new_price').each(function() {
            const rub = $(this).data('rub');
            if (rub) {
                // Форматируем с пробелами для тысяч и добавляем знак рубля
                $(this).text(rub.toLocaleString('ru-RU') + ' ₽');
            }
        });
    }
    
    // Функция показа цен в долларах
    function showDollars() {
        $('.dollar_ruble').addClass('active');
        $('.btn_ruble').removeClass('active');
        
        $('.old_price, .new_price').each(function() {
            const usd = $(this).data('usd');
            if (usd) {
                // Форматируем и добавляем знак доллара
                $(this).text('$' + usd.toLocaleString('en-US'));
            }
        });
    };


    /*======= modal =======*/
    /* let step = 0;

    // Функция для закрытия всего
    function closeAll() {
        $('#paint-item').removeClass('activate expanded');
        $('#paint-item .moreButton, #paint-item .content-box').remove();
        step = 0;
    }
    
    $('#paint-item').on('click', function() {
        const $this = $(this);
        const buttonText = 'СПИСОК КРАСОК';
        
        e.stopPropagation(); // Важно: останавливаем всплытие
        $this.toggleClass('activate');
        
        if ( (step === 0) ) {
            $this.append(`<button class="moreButton">${buttonText}</button>`);
        };

        step = 1;
        
        return $this;
    });

    
    // Используем делегирование событий для динамически созданной кнопки
    $(document).on('click', '.moreButton', function() {
        if (step === 1) {
            // Шаг 2: Создаем рамку со списком и кнопкой внутри
            const $contentBox = $('<div class="content-box"></div>');

            const $buttonClone = $(this).clone();
            $buttonClone.text('СПИСОК КРАСОК');
            
            // Создаем список
            const $list = $('<ul></ul>');
            for (let i = 1; i <= 5; i++) {
                $list.append(`<li>Пункт списка №${i}</li>`);
            }
            
            /* // Клонируем текущую кнопку
            const $buttonClone = $(this).clone();
            $buttonClone.text('Посмотреть еще (внутри рамки)'); */
            
           /*  // Добавляем все в рамку
            $contentBox.append($buttonClone);
            $contentBox.append('<h3>Дополнительный контент:</h3>');
            $contentBox.append($list);
            
            
            // Заменяем текущую кнопку рамкой
            $(this).replaceWith($contentBox);
            
            // Показываем рамку с анимацией
            $contentBox.fadeIn(400);
            
            step = 2;
            
        }
    });

    // Закрытие по клику вне элемента
    $(document).on('click', function(e) {
        if (!$(e.target).closest('#paint-item').length && step > 0) {
            closeAll();
        }
    }); */ 


   /*  let step = 0; // 0 - ничего, 1 - кнопка, 2 - список
    
    // Функция закрытия
    function closeAll() {
        $('#paint-item').removeClass('activate expanded');
        $('#paint-item .moreButton, #paint-item .content-box').remove();
        step = 0;
    }
    
    // Клик по основному элементу
    $('#paint-item').on('click', function(e) {
        // Если клик произошел по кнопке - игнорируем
        if ($(e.target).hasClass('moreButton')) {
            return;
        }
        
        // Если уже открыт список - ничего не делаем
        if (step === 2) return;
        
        const $this = $(this);
        
        if (step === 0) {
            // Первый клик - показываем кнопку
            $this.addClass('activate');
            $this.append('<button class="moreButton">СПИСОК КРАСОК</button>');
            step = 1;
        } else if (step === 1) {
            // Клик на элемент (не на кнопку) - закрываем
            closeAll();
        }
    });
    
    // Клик по кнопке "СПИСОК КРАСОК" (вне рамки)
    $(document).on('click', '.moreButton', function(e) {
        e.stopPropagation(); // Останавливаем всплытие
        
        if (step === 1) {
            const $this = $(this);
            const $parent = $('#paint-item');
            
            // Создаем рамку со списком
            const $contentBox = $('<div class="content-box"></div>');
            
            // Кнопка внутри рамки
            const $buttonClone = $('<button class="moreButton">СПИСОК КРАСОК</button>');
            
            // Список
            const $list = $('<ul></ul>');
            $list.append('<li>Кобальт лазурно-голубой 1</li>');
            $list.append('<li>Горизонт синий</li>');
            $list.append('<li>Кобальт бирюзовый</li>');
            $list.append('<li>Церулеум</li>');
            $list.append('<li>Сиена натуральная</li>');
            $list.append('<li>Охра красная</li>');
            $list.append('<li>Сиена жженая</li>');
            $list.append('<li>Пиррол оранжевый</li>');
            $list.append('<li>Кадмий красный светлый</li>');
            $list.append('<li>Опера</li>');
            $list.append('<li>Кобальт</li>');
            
            // Добавляем всё в рамку
            $contentBox.append($buttonClone);
            $contentBox.append($list);
            
            // Заменяем кнопку рамкой
            $this.replaceWith($contentBox);
            
            // Обновляем состояние
            $parent.addClass('expanded');
            step = 2;
        }
    });
    
    // Клик по кнопке внутри рамки (третий клик)
    $(document).on('click', '.content-box .moreButton', function(e) {
        e.stopPropagation();
        closeAll();
    });
    
    // Клик по любому месту вне элемента - закрываем всё
    $(document).on('click', function(e) {
        if (!$(e.target).closest('#paint-item').length && step > 0) {
            closeAll();
        }
    }); */


    let step = 0; // 0 - ничего, 1 - кнопка, 2 - список

    // Функция закрытия
    function closeAll() {
        $('#paint-item').removeClass('activate expanded');
        $('#paint-item .moreButton, #paint-item .content-box').remove();
        step = 0;
    }

    // Клик по основному элементу
    $('#paint-item').on('click', function(e) {
        // Если клик произошел по кнопке - игнорируем
        if ($(e.target).hasClass('moreButton')) {
            return;
        }
        
        // Если уже открыт список - ничего не делаем
        if (step === 2) return;
        
        const $this = $(this);
        
        if (step === 0) {
            // Первый клик - показываем кнопку
            $this.addClass('activate');
            $this.append('<button class="moreButton">СПИСОК КРАСОК</button>');
            step = 1;
        } else if (step === 1) {
            // Клик на элемент (не на кнопку) - закрываем
            closeAll();
        }
    });

    // Клик по кнопке "СПИСОК КРАСОК" (вне рамки)
    $(document).on('click', '.moreButton', function(e) {
        e.stopPropagation(); // Останавливаем всплытие
        
        if (step === 1) {
            const $this = $(this);
            const $parent = $('#paint-item');
            
            // Создаем рамку со списком
            const $contentBox = $('<div class="content-box"></div>');
            
            // Кнопка всегда вверху рамки
            const $buttonContainer = $('<div class="button-container"></div>');
            const $buttonClone = $('<button class="moreButton">СПИСОК КРАСОК</button>');
            $buttonContainer.append($buttonClone);
            
            // Список с прокруткой
            const $listContainer = $('<div class="list-container"></div>');
            const $list = $('<ul></ul>');
            
            // Добавляем элементы списка
            const paints = [
                'Кобальт лазурно-голубой 1',
                'Горизонт синий',
                'Кобальт бирюзовый',
                'Церулеум',
                'Сиена натуральная',
                'Охра красная',
                'Сиена жженая',
                'Пиррол оранжевый',
                'Кадмий красный светлый',
                'Опера',
                'Кобальт'
            ];
            
            paints.forEach(paint => {
                $list.append('<li>' + paint + '</li>');
            });
            
            $listContainer.append($list);
            
            // Добавляем всё в рамку (кнопка всегда вверху)
            $contentBox.append($buttonContainer);
            $contentBox.append($listContainer);
            
            // Заменяем кнопку рамкой
            $this.replaceWith($contentBox);
            
            // Обновляем состояние
            $parent.addClass('expanded');
            step = 2;
        }
    });

    // Клик по кнопке внутри рамки (третий клик)
    $(document).on('click', '.content-box .moreButton', function(e) {
        e.stopPropagation();
        closeAll();
    });

    // Клик по любому месту вне элемента - закрываем всё
    $(document).on('click', function(e) {
        if (!$(e.target).closest('#paint-item').length && step > 0) {
            closeAll();
        }
    });



    


});