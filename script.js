/**
 * FASTTEAM - ТОЛЫҚ ЖҰМЫС ІСТЕЙТІН JAVASCRIPT
 * Халық Банк + Kaspi Gold + НАҚТЫ АУА РАЙЫ + ТІЛ АУДАРМАСЫ + WAITLIST + QR CHECK-IN + GOOGLE MAPS
 */

// ===== API КОНФИГУРАЦИЯСЫ =====
const API_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('token');

// ===== ТҰРАҚТЫ МӘНДЕР =====
const KASPI_NUMBER = '4400430430346997';
const HALYK_NUMBER = '4003035197662062';

// ===== ҚАЛА АТАУЛАРЫ =====
const cityNames = {
    'taraz': 'Тараз', 'almaty': 'Алматы', 'astana': 'Астана',
    'shymkent': 'Шымкент', 'aktobe': 'Ақтөбе', 'karaganda': 'Қарағанды',
    'aktau': 'Ақтау', 'atyrau': 'Атырау', 'pavlodar': 'Павлодар',
    'oskemen': 'Өскемен', 'semey': 'Семей', 'kostanay': 'Қостанай',
    'kyzylorda': 'Қызылорда', 'uralsk': 'Орал', 'petropavl': 'Петропавл',
    'taldykorgan': 'Талдықорған', 'online': 'Онлайн'
};

// ===== ҚАЛА КООРДИНАТТАРЫ =====
const cityCoordinates = {
    'taraz': { lat: 42.9, lon: 71.37 },
    'almaty': { lat: 43.222, lon: 76.851 },
    'astana': { lat: 51.169, lon: 71.449 },
    'shymkent': { lat: 42.3, lon: 69.6 },
    'aktobe': { lat: 50.3, lon: 57.2 },
    'karaganda': { lat: 49.8, lon: 73.1 },
    'aktau': { lat: 43.65, lon: 51.2 },
    'atyrau': { lat: 47.1, lon: 51.9 },
    'pavlodar': { lat: 52.3, lon: 76.9 },
    'oskemen': { lat: 49.95, lon: 82.6 },
    'semey': { lat: 50.4, lon: 80.2 },
    'kostanay': { lat: 53.2, lon: 63.6 },
    'kyzylorda': { lat: 44.8, lon: 65.5 },
    'uralsk': { lat: 51.2, lon: 51.4 },
    'petropavl': { lat: 54.9, lon: 69.1 },
    'taldykorgan': { lat: 45.0, lon: 78.4 },
    'online': { lat: 42.9, lon: 71.37 }
};

let weatherCache = {};
let currentLanguage = 'kk';
let currentWaitlist = null;
let waitlistInterval = null;

// ===== ТІЛДЕР =====
const translations = {
    'kk': {
        'welcome': 'Қош келдіңіз!',
        'login': 'Кіру',
        'register': 'Тіркелу',
        'logout': 'Шығу',
        'forgotPassword': 'Құпия сөзді ұмыттыңыз ба?',
        'phoneNumber': 'Телефон нөмірі',
        'password': 'Құпия сөз',
        'fullName': 'Аты-жөні',
        'city': 'Қала',
        'all': 'Барлығы',
        'free': 'Тегін',
        'premium': 'PREMIUM',
        'join': 'Қатысу',
        'create': 'Құру',
        'back': 'Артқа',
        'apply': 'Қолдану',
        'refresh': 'Жаңарту',
        'km': 'км',
        'min': 'мин',
        'online': 'Онлайн',
        'amount': 'Сома',
        'qrCode': 'QR код',
        'scanQR': 'QR сканерлеу',
        'numberCopied': 'Нөмір көшірілді!',
        'success': 'сәтті',
        'and': 'және',
        'enter': 'енгізіңіз',
        'allFieldsRequired': 'Барлық өрістерді толтырыңыз!',
        'bonus': 'бонус',
        'alreadyJoined': 'Сіз уже қосылдыңыз!',
        'joinedMatch': 'Сіз матчқа қосылдыңыз!',
        'noSpots': 'Бос орын жоқ!',
        'joinedTournament': 'Сіз турнирге қосылдыңыз!',
        'applied': 'қолданылды',
        'discount': 'жеңілдік',
        'fillingFast': 'Тез толып жатыр!',
        'almostFull': 'Бос орын аз',
        'spotsAvailable': 'Орын бар',
        'startingSoon': 'Жақында басталады',
        'full': 'Толы',
        'waitlist': 'Күту тізімі',
        'yourPosition': 'Сіздің кезегіңіз',
        'viewDetails': 'Толығырақ',
        'positionInQueue': 'кезектегі орын',
        'estimatedWait': 'Шамамен 15 мин күту',
        'waiting': 'Күтуде',
        'yourTurn': 'Сіздің кезегіңіз',
        'leaveQueue': 'Кезектен шығу',
        'qrCheckIn': 'QR Check-In',
        'qrInstructions': 'Кіру үшін QR кодты сканерлеңіз',
        'downloadQr': 'QR кодты жүктеу',
        
        // Қалалар
        'taraz': 'Тараз',
        'almaty': 'Алматы',
        'astana': 'Астана',
        'shymkent': 'Шымкент',
        
        // Спорт түрлері
        'sport': 'СПОРТ',
        'esport': 'КИБЕРСПОРТ',
        'football': 'Футбол',
        'basketball': 'Баскетбол',
        'volleyball': 'Волейбол',
        'tennis': 'Теннис',
        'boxing': 'Бокс',
        'mma': 'MMA',
        'chess': 'Шахмат',
        'handball': 'Гандбол',
        'hockey': 'Хоккей',
        'futsal': 'Футзал',
        'athletics': 'Атлетика',
        'swimming': 'Жүзу',
        'freefire': 'Free Fire',
        'pubg': 'PUBG',
        'cs2': 'CS2',
        'dota2': 'Dota 2',
        'lol': 'LoL',
        'valorant': 'Valorant',
        'overwatch': 'Overwatch',
        'rainbow': 'Rainbow Six',
        'apex': 'Apex',
        'fifa': 'FIFA',
        'minecraft': 'Minecraft',
        'wow': 'WoW',
        
        // Басқа
        'createMatch': 'Матч құру',
        'createTeam': 'Команда құру',
        'createNewMatch': 'Жаңа матч құру',
        'createNewTeam': 'Жаңа команда құру',
        'createNewTournament': 'Жаңа турнир құру',
        'createTournament': 'Турнир құру',
        'tournaments': 'ТУРНИРЛЕР',
        'activeMatches': 'БЕЛСЕНДІ МАТЧТАР',
        'nearbyMatches': 'Жақын матчтар',
        'nearbyMatchesCount': 'Жақында 3 матч',
        'myLocation': 'Менің орным',
        'sportEventsIn': 'Тараздағы спорт оқиғалары',
        'friends': 'Достар',
        'yourBonuses': 'Бонустарыңыз',
        'nextBonus': 'Келесі бонус',
        'kaspiQRPayment': 'Kaspi QR төлем',
        'premiumFeatures': '✓ 0% комиссия • Шексіз матч • Жарнамасыз',
        
        // Төлем
        'paymentMethod': 'Төлем әдісін таңдаңыз',
        'cardNumber': 'Карта нөмірі',
        'expiryDate': 'Мерзімі',
        'cvv': 'CVV',
        'cardHolder': 'Карта иесі',
        'payWithKaspi': 'Kaspi арқылы төлеу',
        'kaspiSecure': 'Kaspi Қауіпсіз төлем',
        'monthlySubscription': 'Айлық жазылым',
        'paymentAmount': 'Төлем сомасы',
        'debit': 'Дебет',
        'bank': 'Банк',
        'recipient': 'Алушы',
        'card': 'Карта',
        'expiry': 'Мерзімі',
        'scanKaspiQR': 'Kaspi QR сканерлеу',
        'clickToCopyCard': 'Картаны басып нөмірді көшіріңіз',
        'copyKaspiNumber': 'Kaspi нөмірін көшіру',
        'copyHalykNumber': 'Халық Банк нөмірін көшіру',
        'securePayment': 'Төлем қауіпсіз. Сіздің деректеріңіз қорғалған.',
        
        // Матч құру
        'sportType': 'Спорт түрі',
        'address': 'Мекен-жай',
        'time': 'Уақыт',
        'playersCount': 'Ойыншылар саны',
        'players': 'ойыншы',
        'price': 'Бағасы (₸)',
        'promocode': 'Промокод',
        'matchTitle': 'Матч атауы',
        'location': 'Мекен-жай',
        'dateTime': 'Күні мен уақыты',
        'maxPlayers': 'Ойыншылар саны',
        'mapLink': 'Google Maps сілтемесі',
        
        // Турнир
        'tournamentName': 'Турнир аты',
        'startDate': 'Басталу күні',
        'participants': 'Қатысушылар',
        'prizePool': 'Жүлде қоры (₸)',
        'entryFee': 'Қатысу жарнасы (₸)',
        'tarazCup': 'Тараз Кубогі',
        
        // Команда
        'teamName': 'Команда аты',
        'teamLogo': 'Команда логотипі',
        
        // Профиль
        'changeProfilePhoto': 'Профиль суретін өзгерту',
        'selectImage': 'Сурет таңдау',
        'orChoose': 'Немесе таңдаңыз:',
        
        // Орындар
        'centralStadium': 'Орталық стадион',
        'sportsPalace': 'Спорт сарайы',
        
        // Ауа райы
        'partlyCloudy': 'Жартылай бұлтты',
        'clear': 'Ашық',
        'cloudy': 'Бұлтты',
        'fog': 'Тұман',
        'rain': 'Жаңбыр',
        'snow': 'Қар',
        'thunder': 'Найзағай',
        'reserve': 'резерв',
    },
    'ru': {
        'welcome': 'Добро пожаловать!',
        'login': 'Вход',
        'register': 'Регистрация',
        'logout': 'Выход',
        'forgotPassword': 'Забыли пароль?',
        'phoneNumber': 'Номер телефона',
        'password': 'Пароль',
        'fullName': 'ФИО',
        'city': 'Город',
        'all': 'Все',
        'free': 'Бесплатно',
        'premium': 'PREMIUM',
        'join': 'Участвовать',
        'create': 'Создать',
        'back': 'Назад',
        'apply': 'Применить',
        'refresh': 'Обновить',
        'km': 'км',
        'min': 'мин',
        'online': 'Онлайн',
        'amount': 'Сумма',
        'qrCode': 'QR код',
        'scanQR': 'Сканировать QR',
        'numberCopied': 'Номер скопирован!',
        'success': 'успешно',
        'and': 'и',
        'enter': 'введите',
        'allFieldsRequired': 'Заполните все поля!',
        'bonus': 'бонус',
        'alreadyJoined': 'Вы уже присоединились!',
        'joinedMatch': 'Вы присоединились к матчу!',
        'noSpots': 'Нет свободных мест!',
        'joinedTournament': 'Вы присоединились к турниру!',
        'applied': 'применен',
        'discount': 'скидка',
        'fillingFast': 'Быстро заполняется!',
        'almostFull': 'Мало мест',
        'spotsAvailable': 'Есть места',
        'startingSoon': 'Скоро начнется',
        'full': 'Полный',
        'waitlist': 'Лист ожидания',
        'yourPosition': 'Ваша очередь',
        'viewDetails': 'Подробнее',
        'positionInQueue': 'место в очереди',
        'estimatedWait': 'Примерно 15 мин ожидания',
        'waiting': 'Ожидание',
        'yourTurn': 'Ваша очередь',
        'leaveQueue': 'Выйти из очереди',
        'qrCheckIn': 'QR Check-In',
        'qrInstructions': 'Сканируйте QR код для входа',
        'downloadQr': 'Скачать QR код',
        'taraz': 'Тараз',
        'almaty': 'Алматы',
        'astana': 'Астана',
        'shymkent': 'Шымкент',
        'sport': 'СПОРТ',
        'esport': 'КИБЕРСПОРТ',
        'football': 'Футбол',
        'basketball': 'Баскетбол',
        'volleyball': 'Волейбол',
        'tennis': 'Теннис',
        'boxing': 'Бокс',
        'mma': 'ММА',
        'chess': 'Шахматы',
        'handball': 'Гандбол',
        'hockey': 'Хоккей',
        'futsal': 'Футзал',
        'athletics': 'Атлетика',
        'swimming': 'Плавание',
        'freefire': 'Free Fire',
        'pubg': 'PUBG',
        'cs2': 'CS2',
        'dota2': 'Dota 2',
        'lol': 'LoL',
        'valorant': 'Valorant',
        'overwatch': 'Overwatch',
        'rainbow': 'Rainbow Six',
        'apex': 'Apex',
        'fifa': 'FIFA',
        'minecraft': 'Minecraft',
        'wow': 'WoW',
        'createMatch': 'Создать матч',
        'createTeam': 'Создать команду',
        'createNewMatch': 'Создать новый матч',
        'createNewTeam': 'Создать новую команду',
        'createNewTournament': 'Создать новый турнир',
        'createTournament': 'Создать турнир',
        'tournaments': 'ТУРНИРЫ',
        'activeMatches': 'АКТИВНЫЕ МАТЧИ',
        'nearbyMatches': 'Ближайшие матчи',
        'nearbyMatchesCount': 'Рядом 3 матча',
        'myLocation': 'Мое местоположение',
        'sportEventsIn': 'Спортивные события в Таразе',
        'friends': 'Друзья',
        'yourBonuses': 'Ваши бонусы',
        'nextBonus': 'Следующий бонус',
        'kaspiQRPayment': 'Kaspi QR оплата',
        'premiumFeatures': '✓ 0% комиссия • Безлимитные матчи • Без рекламы',
        'paymentMethod': 'Выберите способ оплаты',
        'cardNumber': 'Номер карты',
        'expiryDate': 'Срок действия',
        'cvv': 'CVV',
        'cardHolder': 'Владелец карты',
        'payWithKaspi': 'Оплатить через Kaspi',
        'kaspiSecure': 'Kaspi Безопасный платеж',
        'monthlySubscription': 'Месячная подписка',
        'paymentAmount': 'Сумма платежа',
        'debit': 'Дебет',
        'bank': 'Банк',
        'recipient': 'Получатель',
        'card': 'Карта',
        'expiry': 'Срок',
        'scanKaspiQR': 'Сканировать Kaspi QR',
        'clickToCopyCard': 'Нажмите на карту чтобы скопировать номер',
        'copyKaspiNumber': 'Скопировать номер Kaspi',
        'copyHalykNumber': 'Скопировать номер Halyk Bank',
        'securePayment': 'Платеж безопасен. Ваши данные защищены.',
        'sportType': 'Вид спорта',
        'address': 'Адрес',
        'time': 'Время',
        'playersCount': 'Количество игроков',
        'players': 'игроков',
        'price': 'Цена (₸)',
        'promocode': 'Промокод',
        'matchTitle': 'Название матча',
        'location': 'Место проведения',
        'dateTime': 'Дата и время',
        'maxPlayers': 'Количество игроков',
        'mapLink': 'Ссылка Google Maps',
        'tournamentName': 'Название турнира',
        'startDate': 'Дата начала',
        'participants': 'Участники',
        'prizePool': 'Призовой фонд (₸)',
        'entryFee': 'Взнос (₸)',
        'tarazCup': 'Кубок Тараза',
        'teamName': 'Название команды',
        'teamLogo': 'Логотип команды',
        'changeProfilePhoto': 'Изменить фото профиля',
        'selectImage': 'Выбрать изображение',
        'orChoose': 'Или выберите:',
        'centralStadium': 'Центральный стадион',
        'sportsPalace': 'Дворец спорта',
        'partlyCloudy': 'Переменная облачность',
        'clear': 'Ясно',
        'cloudy': 'Облачно',
        'fog': 'Туман',
        'rain': 'Дождь',
        'snow': 'Снег',
        'thunder': 'Гроза',
        'reserve': 'резерв',
    },
    'en': {
        'welcome': 'Welcome!',
        'login': 'Login',
        'register': 'Register',
        'logout': 'Logout',
        'forgotPassword': 'Forgot password?',
        'phoneNumber': 'Phone number',
        'password': 'Password',
        'fullName': 'Full name',
        'city': 'City',
        'all': 'All',
        'free': 'Free',
        'premium': 'PREMIUM',
        'join': 'Join',
        'create': 'Create',
        'back': 'Back',
        'apply': 'Apply',
        'refresh': 'Refresh',
        'km': 'km',
        'min': 'min',
        'online': 'Online',
        'amount': 'Amount',
        'qrCode': 'QR code',
        'scanQR': 'Scan QR',
        'numberCopied': 'Number copied!',
        'success': 'successfully',
        'and': 'and',
        'enter': 'enter',
        'allFieldsRequired': 'Fill all fields!',
        'bonus': 'bonus',
        'alreadyJoined': 'You have already joined!',
        'joinedMatch': 'You joined the match!',
        'noSpots': 'No spots available!',
        'joinedTournament': 'You joined the tournament!',
        'applied': 'applied',
        'discount': 'discount',
        'fillingFast': 'Filling Fast!',
        'almostFull': 'Almost Full',
        'spotsAvailable': 'Spots Available',
        'startingSoon': 'Starting Soon',
        'full': 'Full',
        'waitlist': 'Waitlist',
        'yourPosition': 'Your Position',
        'viewDetails': 'View Details',
        'positionInQueue': 'position in queue',
        'estimatedWait': 'Approx. 15 min wait',
        'waiting': 'Waiting',
        'yourTurn': 'Your Turn',
        'leaveQueue': 'Leave Queue',
        'qrCheckIn': 'QR Check-In',
        'qrInstructions': 'Scan QR code to enter',
        'downloadQr': 'Download QR Code',
        'taraz': 'Taraz',
        'almaty': 'Almaty',
        'astana': 'Astana',
        'shymkent': 'Shymkent',
        'sport': 'SPORT',
        'esport': 'ESPORT',
        'football': 'Football',
        'basketball': 'Basketball',
        'volleyball': 'Volleyball',
        'tennis': 'Tennis',
        'boxing': 'Boxing',
        'mma': 'MMA',
        'chess': 'Chess',
        'handball': 'Handball',
        'hockey': 'Hockey',
        'futsal': 'Futsal',
        'athletics': 'Athletics',
        'swimming': 'Swimming',
        'freefire': 'Free Fire',
        'pubg': 'PUBG',
        'cs2': 'CS2',
        'dota2': 'Dota 2',
        'lol': 'LoL',
        'valorant': 'Valorant',
        'overwatch': 'Overwatch',
        'rainbow': 'Rainbow Six',
        'apex': 'Apex',
        'fifa': 'FIFA',
        'minecraft': 'Minecraft',
        'wow': 'WoW',
        'createMatch': 'Create Match',
        'createTeam': 'Create Team',
        'createNewMatch': 'Create New Match',
        'createNewTeam': 'Create New Team',
        'createNewTournament': 'Create New Tournament',
        'createTournament': 'Create Tournament',
        'tournaments': 'TOURNAMENTS',
        'activeMatches': 'ACTIVE MATCHES',
        'nearbyMatches': 'Nearby Matches',
        'nearbyMatchesCount': '3 matches nearby',
        'myLocation': 'My Location',
        'sportEventsIn': 'Sport events in Taraz',
        'friends': 'Friends',
        'yourBonuses': 'Your Bonuses',
        'nextBonus': 'Next Bonus',
        'kaspiQRPayment': 'Kaspi QR Payment',
        'premiumFeatures': '✓ 0% commission • Unlimited matches • No ads',
        'paymentMethod': 'Choose payment method',
        'cardNumber': 'Card number',
        'expiryDate': 'Expiry date',
        'cvv': 'CVV',
        'cardHolder': 'Card holder',
        'payWithKaspi': 'Pay with Kaspi',
        'kaspiSecure': 'Kaspi Secure Payment',
        'monthlySubscription': 'Monthly subscription',
        'paymentAmount': 'Payment amount',
        'debit': 'Debit',
        'bank': 'Bank',
        'recipient': 'Recipient',
        'card': 'Card',
        'expiry': 'Expiry',
        'scanKaspiQR': 'Scan Kaspi QR',
        'clickToCopyCard': 'Click on card to copy number',
        'copyKaspiNumber': 'Copy Kaspi number',
        'copyHalykNumber': 'Copy Halyk Bank number',
        'securePayment': 'Payment secure. Your data is protected.',
        'sportType': 'Sport type',
        'address': 'Address',
        'time': 'Time',
        'playersCount': 'Players count',
        'players': 'players',
        'price': 'Price (₸)',
        'promocode': 'Promocode',
        'matchTitle': 'Match title',
        'location': 'Location',
        'dateTime': 'Date and time',
        'maxPlayers': 'Max players',
        'mapLink': 'Google Maps link',
        'tournamentName': 'Tournament name',
        'startDate': 'Start date',
        'participants': 'Participants',
        'prizePool': 'Prize pool (₸)',
        'entryFee': 'Entry fee (₸)',
        'tarazCup': 'Taraz Cup',
        'teamName': 'Team name',
        'teamLogo': 'Team logo',
        'changeProfilePhoto': 'Change profile photo',
        'selectImage': 'Select image',
        'orChoose': 'Or choose:',
        'centralStadium': 'Central Stadium',
        'sportsPalace': 'Sports Palace',
        'partlyCloudy': 'Partly cloudy',
        'clear': 'Clear',
        'cloudy': 'Cloudy',
        'fog': 'Fog',
        'rain': 'Rain',
        'snow': 'Snow',
        'thunder': 'Thunder',
        'reserve': 'reserve',
    }
};

// ===== API СҰРАУ ФУНКЦИЯСЫ =====
async function apiRequest(endpoint, method = 'GET', data = null) {
    const headers = {
        'Content-Type': 'application/json',
    };

    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    const options = {
        method,
        headers,
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'API request failed');
        }

        return result;
    } catch (error) {
        console.error('API Error:', error);
        showNotification(`❌ ${error.message}`);
        throw error;
    }
}

// ===== ТІЛ АУЫСТЫРУ =====
function changeLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

// ===== QR CHECK-IN ЖҮЙЕСІ =====
function initQRSystem() {
    const closeQrBtn = document.getElementById('closeQrModal');
    if (closeQrBtn) {
        closeQrBtn.addEventListener('click', closeQRCheckin);
    }
    
    const downloadQrBtn = document.getElementById('downloadQrBtn');
    if (downloadQrBtn) {
        downloadQrBtn.addEventListener('click', downloadQRCode);
    }
}

function openQRCheckin(matchName, city, location, time) {
    const modal = document.getElementById('qrCheckinModal');
    const matchInfo = document.getElementById('qrMatchInfo');
    const canvas = document.getElementById('qrCodeCanvas');
    
    matchInfo.innerHTML = `
        <h4>⚽ ${matchName}</h4>
        <p><i class="fas fa-map-marker-alt"></i> ${city}, ${location}</p>
        <p><i class="far fa-clock"></i> ${time}</p>
    `;
    
    const qrData = JSON.stringify({
        match: matchName,
        city: city,
        location: location,
        time: time,
        userId: 'user123',
        timestamp: new Date().toISOString()
    });
    
    QRCode.toCanvas(canvas, qrData, {
        width: 200,
        margin: 2,
        color: {
            dark: '#000000',
            light: '#ffffff'
        }
    }, function(error) {
        if (error) console.error(error);
    });
    
    modal.classList.remove('hidden');
}

function closeQRCheckin() {
    document.getElementById('qrCheckinModal').classList.add('hidden');
}

function downloadQRCode() {
    const canvas = document.getElementById('qrCodeCanvas');
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL();
    link.click();
}

// ===== WAITLIST ЖҮЙЕСІ =====
function initWaitlistSystem() {
    const closeWaitlistBtn = document.getElementById('closeWaitlistModal');
    if (closeWaitlistBtn) {
        closeWaitlistBtn.addEventListener('click', closeWaitlist);
    }
    
    const leaveWaitlistBtn = document.getElementById('leaveWaitlistBtn');
    if (leaveWaitlistBtn) {
        leaveWaitlistBtn.addEventListener('click', leaveWaitlist);
    }
}

function openWaitlist(matchName) {
    const modal = document.getElementById('waitlistModal');
    const matchInfo = document.getElementById('waitlistMatchInfo');
    const positionEl = document.getElementById('waitlistPosition');
    const progressBar = document.getElementById('waitlistProgressBar');
    const estimateEl = document.getElementById('waitlistEstimate');
    const playersList = document.getElementById('waitlistPlayers');
    
    const position = Math.floor(Math.random() * 5) + 1;
    const totalInQueue = position + Math.floor(Math.random() * 5) + 2;
    const progress = ((totalInQueue - position) / totalInQueue) * 100;
    const waitTime = position * 5;
    
    matchInfo.innerHTML = `
        <h4>⚽ ${matchName}</h4>
        <p><span class="waitlist-position">#${position}</span> <span data-i18n="positionInQueue">кезектегі орын</span></p>
    `;
    
    positionEl.textContent = `#${position}`;
    progressBar.style.width = `${progress}%`;
    estimateEl.innerHTML = `<i class="far fa-clock"></i> Шамамен ${waitTime} мин күту`;
    
    let playersHtml = '';
    for (let i = 1; i <= position; i++) {
        if (i === position) {
            playersHtml += `
                <div class="waitlist-player current">
                    <span class="player-name">Сіз</span>
                    <span class="player-status"><i class="fas fa-arrow-right"></i> Сіздің кезегіңіз</span>
                </div>
            `;
        } else {
            playersHtml += `
                <div class="waitlist-player">
                    <span class="player-name">Ойыншы ${i}</span>
                    <span class="player-status waiting"><i class="fas fa-hourglass-half"></i> Күтуде</span>
                </div>
            `;
        }
    }
    playersList.innerHTML = playersHtml;
    
    showWaitlistStatus(matchName, position, progress);
    
    modal.classList.remove('hidden');
    
    startWaitlistUpdates(matchName);
}

function closeWaitlist() {
    document.getElementById('waitlistModal').classList.add('hidden');
    if (waitlistInterval) {
        clearInterval(waitlistInterval);
        waitlistInterval = null;
    }
}

function leaveWaitlist() {
    if (confirm('Кезектен шығатыныңызға сенімдісіз бе?')) {
        closeWaitlist();
        document.getElementById('waitlistStatusCard').classList.add('hidden');
        currentWaitlist = null;
        showNotification('✅ Сіз кезектен шықтыңыз');
    }
}

function showWaitlistStatus(matchName, position, progress) {
    const statusCard = document.getElementById('waitlistStatusCard');
    const positionBadge = document.getElementById('waitlistPositionBadge');
    const matchNameEl = document.getElementById('waitlistMatchName');
    const progressBar = document.getElementById('waitlistProgressSmall');
    
    positionBadge.textContent = `#${position}`;
    matchNameEl.textContent = `⚽ ${matchName}`;
    progressBar.style.width = `${progress}%`;
    
    statusCard.classList.remove('hidden');
}

function startWaitlistUpdates(matchName) {
    if (waitlistInterval) clearInterval(waitlistInterval);
    
    waitlistInterval = setInterval(() => {
        const currentPosition = parseInt(document.getElementById('waitlistPosition').textContent.replace('#', ''));
        if (currentPosition > 1) {
            const newPosition = currentPosition - 1;
            document.getElementById('waitlistPosition').textContent = `#${newPosition}`;
            document.getElementById('waitlistPositionBadge').textContent = `#${newPosition}`;
            
            const totalInQueue = newPosition + 3;
            const progress = ((totalInQueue - newPosition) / totalInQueue) * 100;
            document.getElementById('waitlistProgressBar').style.width = `${progress}%`;
            document.getElementById('waitlistProgressSmall').style.width = `${progress}%`;
            
            const waitTime = newPosition * 5;
            document.getElementById('waitlistEstimate').innerHTML = 
                `<i class="far fa-clock"></i> Шамамен ${waitTime} мин күту`;
            
            if (newPosition === 1) {
                showNotification('✅ Сіздің кезегіңіз! Матчқа қосылыңыз.');
            }
        }
    }, 10000);
}

// ===== MATCH URGENCY FUNCTIONS =====
function updateMatchUrgency(matchCard, currentPlayers, totalPlayers) {
    const urgencyIndicator = matchCard.querySelector('.match-urgency-indicator');
    const spotsLeft = totalPlayers - currentPlayers;
    const percentageFull = (currentPlayers / totalPlayers) * 100;
    
    if (percentageFull >= 80) {
        urgencyIndicator.className = 'match-urgency-indicator high-urgency';
        urgencyIndicator.innerHTML = '<i class="fas fa-bolt"></i> <span class="urgency-text">Тез толып жатыр!</span>';
    } else if (percentageFull >= 50) {
        urgencyIndicator.className = 'match-urgency-indicator medium-urgency';
        urgencyIndicator.innerHTML = '<i class="fas fa-hourglass-half"></i> <span class="urgency-text">Бос орын аз</span>';
    } else {
        urgencyIndicator.className = 'match-urgency-indicator low-urgency';
        urgencyIndicator.innerHTML = '<i class="fas fa-clock"></i> <span class="urgency-text">Орын бар</span>';
    }
    
    const spotsLeftEl = matchCard.querySelector('.spots-left');
    if (spotsLeftEl) {
        spotsLeftEl.textContent = `(${spotsLeft} орын)`;
    }
}

// ===== JOIN MATCH FUNCTION =====
function joinMatch(button, matchName) {
    if (button.classList.contains('joined')) {
        alert('Сіз уже қосылдыңыз!');
        return;
    }
    
    const card = button.closest('.match-card');
    const countSpan = card.querySelector('.player-count');
    const [current, total] = countSpan.textContent.split('/').map(str => parseInt(str));
    
    if (current < total) {
        const newCount = current + 1;
        countSpan.innerHTML = `${newCount}/${total} <span class="spots-left">(${total - newCount} орын)</span>`;
        button.innerHTML = '<i class="fas fa-check-circle"></i> JOIN ✓';
        button.classList.add('joined');
        
        updateMatchUrgency(card, newCount, total);
        
        showNotification(`✅ Сіз "${matchName}" матчқа қосылдыңыз!`);
        
        if (newCount === total) {
            setTimeout(() => {
                const location = card.querySelector('.match-location').textContent.trim();
                const time = card.querySelector('.match-time').textContent.trim();
                openQRCheckin(matchName, 'Тараз', 'Орталық стадион', time);
            }, 1000);
        }
    } else {
        alert('❌ Бос орын жоқ! Күту тізіміне қосылыңыз.');
        openWaitlist(matchName);
    }
}

// ===== БАСТАПҚЫ ИНИЦИАЛИЗАЦИЯ =====
function init() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
    
    const closeKaspi = document.getElementById('closeKaspiModal');
    if (closeKaspi) closeKaspi.addEventListener('click', closeKaspiModal);
    
    const kaspiCopyBtn = document.getElementById('kaspiCopyNumberBtn');
    if (kaspiCopyBtn) kaspiCopyBtn.addEventListener('click', copyKaspiNumber);
    
    const halykCopyBtn = document.getElementById('halykCopyNumberBtn');
    if (halykCopyBtn) halykCopyBtn.addEventListener('click', copyHalykNumber);
    
    const premiumBtn = document.getElementById('premiumBuyBtn');
    if (premiumBtn) {
        premiumBtn.addEventListener('click', function() {
            openKaspiPayment('FASTTEAM PREMIUM', 1990);
        });
    }
    
    const mainCreateBtn = document.getElementById('mainCreateBtn');
    if (mainCreateBtn) {
        mainCreateBtn.addEventListener('click', function() {
            document.getElementById('createMatchFormContainer').classList.toggle('hidden');
        });
    }
    
    const esportCreateBtn = document.getElementById('esportCreateBtn');
    if (esportCreateBtn) {
        esportCreateBtn.addEventListener('click', function() {
            document.getElementById('createMatchFormContainer').classList.toggle('hidden');
        });
    }
    
    const cancelCreateBtn = document.getElementById('cancelCreateMatch');
    if (cancelCreateBtn) {
        cancelCreateBtn.addEventListener('click', function() {
            document.getElementById('createMatchFormContainer').classList.add('hidden');
        });
    }
    
    const submitCreateBtn = document.getElementById('submitCreateMatch');
    if (submitCreateBtn) {
        submitCreateBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createNewMatch();
        });
    }
    
    const applyPromocode = document.getElementById('applyPromocodeInline');
    if (applyPromocode) {
        applyPromocode.addEventListener('click', function() {
            const promocode = document.getElementById('promocodeInput').value;
            if (promocode) {
                alert('✅ Промокод қолданылды! 10% жеңілдік');
            } else {
                alert('❌ Промокод енгізіңіз!');
            }
        });
    }
    
    const createTeamBtn = document.getElementById('createTeamBtn');
    if (createTeamBtn) {
        createTeamBtn.addEventListener('click', function() {
            document.getElementById('teamModal').classList.remove('hidden');
        });
    }
    
    const esportTeamBtn = document.getElementById('esportTeamBtn');
    if (esportTeamBtn) {
        esportTeamBtn.addEventListener('click', function() {
            document.getElementById('teamModal').classList.remove('hidden');
        });
    }
    
    const teamCreateBtn = document.querySelector('.team-create-btn');
    if (teamCreateBtn) {
        teamCreateBtn.addEventListener('click', function() {
            const teamName = document.getElementById('teamName').value;
            if (teamName) {
                alert(`✅ "${teamName}" командасы құрылды!`);
                document.getElementById('teamModal').classList.add('hidden');
                document.getElementById('teamName').value = '';
            } else {
                alert('❌ Команда атын енгізіңіз!');
            }
        });
    }
    
    const closeTeamBtn = document.querySelector('.close-team-modal');
    if (closeTeamBtn) {
        closeTeamBtn.addEventListener('click', function() {
            document.getElementById('teamModal').classList.add('hidden');
        });
    }
    
    const profileCard = document.getElementById('profileCard');
    if (profileCard) {
        profileCard.addEventListener('click', function() {
            document.getElementById('avatarModal').classList.remove('hidden');
        });
    }
    
    const closeAvatarBtn = document.getElementById('closeAvatarModal');
    if (closeAvatarBtn) {
        closeAvatarBtn.addEventListener('click', function() {
            document.getElementById('avatarModal').classList.add('hidden');
        });
    }
    
    document.querySelectorAll('.avatar-preset').forEach(preset => {
        preset.addEventListener('click', function() {
            const avatar = document.getElementById('userAvatar');
            avatar.textContent = this.textContent;
            avatar.style.background = 'linear-gradient(145deg, #00c8ff, #0095c0)';
            avatar.style.backgroundImage = 'none';
            document.getElementById('avatarModal').classList.add('hidden');
        });
    });
    
    const avatarUpload = document.getElementById('avatarUpload');
    if (avatarUpload) {
        avatarUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const avatar = document.getElementById('userAvatar');
                    avatar.textContent = '';
                    avatar.style.backgroundImage = `url(${e.target.result})`;
                    avatar.style.backgroundSize = 'cover';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    const openTournamentBtn = document.getElementById('openTournamentModal');
    if (openTournamentBtn) {
        openTournamentBtn.addEventListener('click', function() {
            document.getElementById('tournamentModal').classList.remove('hidden');
        });
    }
    
    const closeTournamentBtn = document.getElementById('closeTournamentModal');
    if (closeTournamentBtn) {
        closeTournamentBtn.addEventListener('click', function() {
            document.getElementById('tournamentModal').classList.add('hidden');
        });
    }
    
    const createTournamentBtn = document.getElementById('createTournamentBtn');
    if (createTournamentBtn) {
        createTournamentBtn.addEventListener('click', function() {
            const tournamentName = document.getElementById('tournamentName').value;
            if (tournamentName) {
                alert(`✅ "${tournamentName}" турнирі құрылды!`);
                document.getElementById('tournamentModal').classList.add('hidden');
            } else {
                alert('❌ Турнир атын енгізіңіз!');
            }
        });
    }
}

// ===== VISA КАРТАСЫН ФОРМАТТАУ =====
function initVisaCardFormatting() {
    const visaCardNumber = document.getElementById('matchVisaCardNumber');
    if (visaCardNumber) {
        visaCardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})(?=.)/g, '$1 ');
            e.target.value = value;
        });
    }
    
    const visaExpiry = document.getElementById('matchVisaExpiry');
    if (visaExpiry) {
        visaExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    const visaCvv = document.getElementById('matchVisaCvv');
    if (visaCvv) {
        visaCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
    
    const modalVisaCardNumber = document.getElementById('visaCardNumber');
    if (modalVisaCardNumber) {
        modalVisaCardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})(?=.)/g, '$1 ');
            e.target.value = value;
        });
    }
    
    const modalVisaExpiry = document.getElementById('visaExpiry');
    if (modalVisaExpiry) {
        modalVisaExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    const modalVisaCvv = document.getElementById('visaCvv');
    if (modalVisaCvv) {
        modalVisaCvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        });
    }
}

// ===== ҚҰПИЯ СӨЗДІ ҰМЫТТЫҢЫЗ БА? =====
function initForgotPassword() {
    const forgotLink = document.getElementById('forgotPasswordLink');
    if (forgotLink) {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Құпия сөзді қалпына келтіру\n\n+7 700 123 45 67 нөміріне SMS жіберілді.\nҚұпия сөзді қалпына келтіру үшін кодты енгізіңіз.');
        });
    }
}

// ===== EVENT LISTENERS =====
function initEventListeners() {
    const citySelect = document.getElementById('mainCitySelect');
    if (citySelect) {
        citySelect.addEventListener('change', function() {
            updateActiveCityLabel(this.value);
            getWeather(this.value);
            if (authToken) {
                loadMatchesFromAPI();
            }
        });
    }
    
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            const phone = document.getElementById('loginPhone').value;
            const password = document.getElementById('loginPassword').value;
            
            if (!phone || !password) {
                alert('Телефон нөмірі мен құпия сөзді енгізіңіз!');
                return;
            }
            
            // Уақытша кіру (тест үшін)
            document.getElementById('loginModal').classList.add('hidden');
            document.getElementById('mainContent').classList.remove('hidden');
            authToken = 'test-token';
            localStorage.setItem('token', 'test-token');
            loadMatchesFromAPI();
        });
    }
    
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const phone = document.getElementById('regPhone').value;
            const password = document.getElementById('regPassword').value;
            
            if (!name || !phone || !password) {
                alert('Барлық өрістерді толтырыңыз!');
                return;
            }
            
            document.getElementById('loginModal').classList.add('hidden');
            document.getElementById('mainContent').classList.remove('hidden');
            alert('🎁 Қош келдіңіз! +100 бонус');
            authToken = 'test-token';
            localStorage.setItem('token', 'test-token');
            loadMatchesFromAPI();
        });
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('loginModal').classList.remove('hidden');
            document.getElementById('mainContent').classList.add('hidden');
            authToken = null;
            localStorage.removeItem('token');
        });
    }
    
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', function() {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        });
        
        registerTab.addEventListener('click', function() {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        });
    }
}

// ===== СПОРТ ЖӘНЕ КИБЕРСПОРТ ТАҢДАУ =====
function initSportTypeSelector() {
    const sportTypeBtns = document.querySelectorAll('.sport-type-btn');
    const sportCategories = document.getElementById('sportCategories');
    const esportCategories = document.getElementById('esportCategories');
    
    if (!sportTypeBtns.length || !sportCategories || !esportCategories) return;
    
    sportTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            sportTypeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (this.dataset.type === 'sport') {
                sportCategories.classList.remove('hidden');
                esportCategories.classList.add('hidden');
                document.body.setAttribute('data-sport', 'football');
            } else {
                sportCategories.classList.add('hidden');
                esportCategories.classList.remove('hidden');
                document.body.setAttribute('data-sport', 'freefire');
            }
        });
    });
    
    document.querySelectorAll('#sportCategories .sport-category').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('#sportCategories .sport-category').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.body.setAttribute('data-sport', this.dataset.sport);
        });
    });
    
    document.querySelectorAll('#esportCategories .sport-category').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('#esportCategories .sport-category').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.body.setAttribute('data-sport', this.dataset.sport);
        });
    });
}

// ===== НАҚТЫ АУА РАЙЫ ЖҮЙЕСІ =====
async function initWeatherSystem() {
    await getWeather('taraz');
    setInterval(async () => {
        const city = document.getElementById('mainCitySelect')?.value || 'taraz';
        await getWeather(city);
    }, 30 * 60 * 1000);
}

async function getWeather(city = 'taraz') {
    const widget = document.getElementById('weatherWidget');
    if (!widget) return;
    
    try {
        widget.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>...</span>';
        
        const coords = cityCoordinates[city] || cityCoordinates.taraz;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true&timezone=auto`;
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!response.ok) throw new Error('API жауап бермеді');
        
        const data = await response.json();
        
        if (data.current_weather) {
            const temp = Math.round(data.current_weather.temperature);
            const code = data.current_weather.weathercode;
            
            let icon = 'cloud-sun';
            let desc = 'Жартылай бұлтты';
            
            if (code === 0) { icon = 'sun'; desc = 'Ашық'; }
            else if (code === 1 || code === 2) { icon = 'cloud-sun'; desc = 'Жартылай бұлтты'; }
            else if (code === 3) { icon = 'cloud'; desc = 'Бұлтты'; }
            else if (code >= 45 && code <= 49) { icon = 'smog'; desc = 'Тұман'; }
            else if (code >= 51 && code <= 67) { icon = 'cloud-rain'; desc = 'Жаңбыр'; }
            else if (code >= 71 && code <= 77) { icon = 'snowflake'; desc = 'Қар'; }
            else if (code >= 80 && code <= 99) { icon = 'bolt'; desc = 'Найзағай'; }
            
            widget.innerHTML = `<i class="fas fa-${icon}"></i> <span>+${temp}°C</span>`;
            widget.title = `${cityNames[city]}: ${desc}, +${temp}°C`;
            
            if (temp > 25) widget.style.background = 'rgba(255,100,100,0.2)';
            else if (temp < 0) widget.style.background = 'rgba(0,200,255,0.2)';
            else widget.style.background = 'rgba(255,215,0,0.15)';
        }
    } catch (error) {
        getFallbackWeather(city);
    }
}

function getFallbackWeather(city) {
    const widget = document.getElementById('weatherWidget');
    if (!widget) return;
    
    const month = new Date().getMonth();
    const hour = new Date().getHours();
    
    let temp;
    if (month >= 5 && month <= 7) temp = 28;
    else if (month >= 8 && month <= 10) temp = 18;
    else if (month >= 2 && month <= 4) temp = 12;
    else temp = -8;
    
    if (city === 'shymkent') temp += 5;
    else if (city === 'almaty') temp += 3;
    else if (city === 'astana') temp -= 7;
    else if (city === 'aktau' || city === 'atyrau') temp += 2;
    else if (city === 'pavlodar' || city === 'oskemen') temp -= 2;
    else if (city === 'petropavl') temp -= 5;
    
    if (hour >= 12 && hour <= 16) temp += 3;
    else if (hour >= 22 || hour <= 5) temp -= 2;
    
    let icon = 'cloud-sun';
    if (temp > 25) icon = 'sun';
    else if (temp > 15) icon = 'cloud-sun';
    else if (temp > 5) icon = 'cloud';
    else icon = 'snowflake';
    
    widget.innerHTML = `<i class="fas fa-${icon}"></i> <span>+${temp}°C</span>`;
    widget.title = `${cityNames[city]} (резерв)`;
}

// ===== KASPI ФУНКЦИЯЛАРЫ =====
function openKaspiPayment(title, amount) {
    const modal = document.getElementById('kaspiModal');
    const modalTitle = document.getElementById('kaspiModalTitle');
    const modalDesc = document.getElementById('kaspiModalDesc');
    const amountEl = document.getElementById('kaspiAmount');
    
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = amount > 0 ? `${amount.toLocaleString()} ₸` : 'Тегін';
    if (amountEl) amountEl.textContent = `${amount.toLocaleString()} ₸`;
    if (modal) modal.classList.remove('hidden');
}

function closeKaspiModal() {
    document.getElementById('kaspiModal').classList.add('hidden');
}

function copyKaspiNumber(event) {
    if (event) event.stopPropagation();
    navigator.clipboard.writeText('4400 4304 3034 6997').then(() => {
        showNotification('✅ Kaspi Gold нөмірі көшірілді!');
    }).catch(() => {
        prompt('Kaspi Gold нөмірін көшіріңіз:', '4400 4304 3034 6997');
    });
}

function copyHalykNumber(event) {
    if (event) event.stopPropagation();
    navigator.clipboard.writeText('4003 0351 9766 2062').then(() => {
        showNotification('✅ Халық Банк нөмірі көшірілді!');
    }).catch(() => {
        prompt('Халық Банк нөмірін көшіріңіз:', '4003 0351 9766 2062');
    });
}

function showNotification(message) {
    const notification = document.getElementById('copyNotification');
    const notificationText = document.getElementById('copyNotificationText');
    
    if (notificationText) notificationText.textContent = message;
    if (notification) {
        notification.classList.remove('hidden');
        setTimeout(() => notification.classList.add('hidden'), 3000);
    }
}

// ===== БАСҚА ФУНКЦИЯЛАР =====
function updateActiveCityLabel(city) {
    const label = document.getElementById('activeCityLabel');
    const cityName = cityNames[city] || 'Тараз';
    if (label) label.textContent = `${cityName}дағы спорт оқиғалары`;
}

function initJoinButtons() {
    document.querySelectorAll('.btn-join.free-join').forEach(btn => {
        btn.addEventListener('click', function() {
            const matchName = this.closest('.match-card').querySelector('h3').textContent;
            joinMatch(this, matchName);
        });
    });
}

function joinTournament(matchName, price) {
    if (price > 0) {
        openKaspiPayment(matchName, price);
    } else {
        alert('✅ Сіз турнирге қосылдыңыз!');
    }
}

function inviteToMatch(matchName) {
    const text = encodeURIComponent(`Сәлем! FASTTEAM қосымшасында "${matchName}" матчына шақырамын! ⚽`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function refreshWeather() {
    const city = document.getElementById('mainCitySelect')?.value || 'taraz';
    getWeather(city);
}

// ===== GOOGLE MAPS ФУНКЦИЯЛАРЫ (ЖАҢА) =====
function initGoogleMapIframe() {
    console.log('Google Maps инициализация...');
    
    const mapFrame = document.getElementById('googleMap');
    const latInput = document.getElementById('matchLat');
    const lngInput = document.getElementById('matchLng');
    const mapLink = document.getElementById('matchMapLink');
    
    // Қала координаттары
    const locations = {
        taraz: { lat: 42.9, lng: 71.37, name: 'Тараз' },
        almaty: { lat: 43.222, lng: 76.851, name: 'Алматы' },
        astana: { lat: 51.169, lng: 71.449, name: 'Астана' },
        online: { lat: 42.9, lng: 71.37, name: 'Онлайн' }
    };
    
    // Google Maps iframe сілтемесін жасау
    function updateMap(lat, lng) {
        // Google Maps embed сілтемесі
        const embedUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d10000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1skk!2skz!4v1234567890`;
        mapFrame.src = embedUrl;
        
        // Координаттарды жаңарту
        latInput.value = lat.toFixed(6);
        lngInput.value = lng.toFixed(6);
        
        // Google Maps сілтемесін жаңарту
        mapLink.value = `https://www.google.com/maps?q=${lat},${lng}`;
    }
    
    // Батырмаларды байланыстыру
    const tarazBtn = document.getElementById('tarazLocationBtn');
    if (tarazBtn) {
        tarazBtn.addEventListener('click', () => {
            updateMap(locations.taraz.lat, locations.taraz.lng);
        });
    }
    
    const almatyBtn = document.getElementById('almatyLocationBtn');
    if (almatyBtn) {
        almatyBtn.addEventListener('click', () => {
            updateMap(locations.almaty.lat, locations.almaty.lng);
        });
    }
    
    const astanaBtn = document.getElementById('astanaLocationBtn');
    if (astanaBtn) {
        astanaBtn.addEventListener('click', () => {
            updateMap(locations.astana.lat, locations.astana.lng);
        });
    }
    
    const onlineBtn = document.getElementById('onlineLocationBtn');
    if (onlineBtn) {
        onlineBtn.addEventListener('click', () => {
            updateMap(locations.online.lat, locations.online.lng);
        });
    }
    
    // Бастапқы карта (Тараз)
    updateMap(locations.taraz.lat, locations.taraz.lng);
    
    console.log('Google Maps инициализациясы аяқталды');
}

// ===== МАТЧ ҚҰРУ ФУНКЦИЯСЫ (ЖАҢА) =====
async function createNewMatch() {
    try {
        const title = document.getElementById('matchTitle')?.value;
        const sport = document.getElementById('matchSportSelect')?.value || 'football';
        const city = document.getElementById('matchCitySelect')?.value || 'taraz';
        const location = document.getElementById('matchLocation')?.value;
        const date = document.getElementById('matchTime')?.value;
        const maxPlayers = document.getElementById('matchPlayersCount')?.value || 8;
        const price = document.getElementById('matchPrice')?.value || 0;
        const lat = document.getElementById('matchLat')?.value;
        const lng = document.getElementById('matchLng')?.value;
        const mapLink = document.getElementById('matchMapLink')?.value;

        if (!title) {
            alert('Матч атауын енгізіңіз!');
            return;
        }

        if (!location) {
            alert('Мекен-жайды енгізіңіз!');
            return;
        }

        if (!date) {
            alert('Уақытты таңдаңыз!');
            return;
        }

        if (!lat || !lng) {
            alert('Картадан орынды таңдаңыз!');
            return;
        }

        const matchData = {
            title: title,
            sport: sport,
            sportType: city === 'online' ? 'esport' : 'sport',
            city: city,
            location: location,
            date: new Date(date).toISOString(),
            time: new Date(date).toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit' }),
            maxPlayers: parseInt(maxPlayers),
            price: parseInt(price),
            coordinates: {
                lat: parseFloat(lat),
                lng: parseFloat(lng)
            },
            mapLink: mapLink || `https://www.google.com/maps?q=${lat},${lng}`
        };

        console.log('Матч деректері:', matchData);

        const response = await apiRequest('/matches', 'POST', matchData);
        console.log('Сервер жауабы:', response);
        
        alert('✅ Матч сәтті құрылды!');
        
        // Форманы жабу және тазалау
        document.getElementById('createMatchFormContainer').classList.add('hidden');
        document.getElementById('matchTitle').value = '';
        document.getElementById('matchLocation').value = '';
        document.getElementById('matchTime').value = '';
        document.getElementById('matchPrice').value = '0';
        
        // Матчтарды қайта жүктеу
        await loadMatchesFromAPI();
        
    } catch (error) {
        console.error('Матч құру қатесі:', error);
        alert('❌ Матч құру кезінде қате орын алды: ' + error.message);
    }
}

// ===== МАТЧТАРДЫ API-ДАН ЖҮКТЕУ =====
async function loadMatchesFromAPI() {
    try {
        const city = document.getElementById('mainCitySelect')?.value || 'taraz';
        const response = await apiRequest(`/matches?city=${city}`);
        
        const matches = Array.isArray(response) ? response : (response.matches || []);
        renderMatchesFromAPI(matches);
    } catch (error) {
        console.error('Матчтарды жүктеу қатесі:', error);
    }
}

// ===== МАТЧТАРДЫ КӨРСЕТУ =====
function renderMatchesFromAPI(matches) {
    const matchList = document.getElementById('matchList');
    if (!matchList) return;
    
    matchList.innerHTML = '';
    
    if (!matches || matches.length === 0) {
        matchList.innerHTML = '<div class="no-matches">Қазір бұл қалада матчтар жоқ</div>';
        return;
    }
    
    matches.forEach(match => {
        const matchCard = createMatchCardFromAPI(match);
        matchList.appendChild(matchCard);
    });
}

// ===== МАТЧ КАРТАСЫН ЖАСАУ =====
function createMatchCardFromAPI(match) {
    const card = document.createElement('div');
    card.className = 'match-card';
    card.dataset.city = match.city;
    card.dataset.sport = match.sport;
    card.dataset.price = match.price;
    
    const currentPlayers = match.currentPlayers?.length || 0;
    const totalPlayers = match.maxPlayers;
    const spotsLeft = totalPlayers - currentPlayers;
    
    let urgencyClass = 'low-urgency';
    let urgencyText = 'Орын бар';
    
    if (spotsLeft <= 2) {
        urgencyClass = 'high-urgency';
        urgencyText = 'Тез толып жатыр!';
    } else if (spotsLeft <= 4) {
        urgencyClass = 'medium-urgency';
        urgencyText = 'Бос орын аз';
    }
    
    const matchTime = match.time || (match.date ? new Date(match.date).toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit' }) : '20:00');
    
    card.innerHTML = `
        <div class="match-urgency-indicator ${urgencyClass}">
            <i class="fas fa-bolt"></i>
            <span class="urgency-text">${urgencyText}</span>
        </div>
        <div class="match-badge ${match.price > 0 ? 'paid-badge' : 'free-badge'}">
            <i class="fas ${match.price > 0 ? 'fa-crown' : 'fa-gift'}"></i>
            ${match.price > 0 ? 'PREMIUM' : 'Тегін'}
        </div>
        <div class="match-header">
            <span class="match-sport"><i class="fas fa-${match.sport}"></i> ${getSportName(match.sport)}</span>
            <span class="match-price ${match.price === 0 ? 'free-price' : ''}">
                ${match.price > 0 ? match.price + '₸' : 'Тегін'}
            </span>
        </div>
        <h3>${match.title}</h3>
        <div class="match-location">
            <i class="fas fa-location-dot"></i> ${match.location}
            <span class="match-time"><i class="far fa-clock"></i> ${matchTime}</span>
        </div>
        <div class="match-players">
            <div class="player-avatars">
                ${renderPlayerAvatarsFromAPI(match.currentPlayers || [])}
            </div>
            <span class="player-count">
                ${currentPlayers}/${totalPlayers}
                <span class="spots-left">(${spotsLeft} орын)</span>
            </span>
        </div>
        <div class="match-actions">
            ${currentPlayers < totalPlayers ? 
                `<button class="btn-join ${match.price > 0 ? 'paid-join' : 'free-join'}" onclick="handleJoinMatch('${match._id}')">
                    <i class="fas ${match.price > 0 ? 'fa-credit-card' : 'fa-hand-pointer'}"></i> JOIN
                </button>` : 
                '<button class="btn-join joined" disabled><i class="fas fa-check-circle"></i> Толы</button>'
            }
            <button class="btn-waitlist" onclick="openWaitlist('${match.title}')">
                <i class="fas fa-clock"></i> Күту тізімі
            </button>
        </div>
    `;
    
    return card;
}

function renderPlayerAvatarsFromAPI(players) {
    if (!players || players.length === 0) {
        return '<div class="avatar">?</div>';
    }
    return players.slice(0, 4).map(p => {
        const name = p.name || p.user?.name || '?';
        return `<div class="avatar">${name.charAt(0)}</div>`;
    }).join('');
}

function getSportName(sport) {
    const names = {
        'football': 'Футбол',
        'basketball': 'Баскетбол',
        'volleyball': 'Волейбол',
        'freefire': 'Free Fire',
        'pubg': 'PUBG',
        'cs2': 'CS2',
        'dota2': 'Dota 2',
        'lol': 'LoL',
        'valorant': 'Valorant',
        'overwatch': 'Overwatch',
        'rainbow': 'Rainbow Six',
        'apex': 'Apex',
        'fifa': 'FIFA',
        'minecraft': 'Minecraft',
        'wow': 'WoW'
    };
    return names[sport] || sport;
}

async function handleJoinMatch(matchId) {
    try {
        const data = await apiRequest(`/matches/${matchId}/join`, 'POST');
        
        if (data.waitlisted) {
            showNotification('✅ Күту тізіміне қосылдыңыз');
            openWaitlist('Матч');
        } else {
            showNotification('✅ Матчқа қосылдыңыз');
            loadMatchesFromAPI();
        }
    } catch (error) {
        console.error('Error joining match:', error);
    }
}

// ===== GOOGLE MAPS ИНИЦИАЛИЗАЦИЯСЫН ҚОСУ =====
function addGoogleMapInitialization() {
    // Матч құру батырмасын басқанда картаны инициализациялау
    const mainCreateBtn = document.getElementById('mainCreateBtn');
    if (mainCreateBtn) {
        mainCreateBtn.addEventListener('click', function() {
            setTimeout(() => {
                if (document.getElementById('googleMap')) {
                    initGoogleMapIframe();
                }
            }, 300);
        });
    }

    const esportCreateBtn = document.getElementById('esportCreateBtn');
    if (esportCreateBtn) {
        esportCreateBtn.addEventListener('click', function() {
            setTimeout(() => {
                if (document.getElementById('googleMap')) {
                    initGoogleMapIframe();
                }
            }, 300);
        });
    }
}

// ===== DOM ЖҮКТЕЛГЕНДЕ =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ FASTTeam инициализация...');
    init();
    initEventListeners();
    initSportTypeSelector();
    initJoinButtons();
    initWeatherSystem();
    updateActiveCityLabel('taraz');
    initVisaCardFormatting();
    initForgotPassword();
    initWaitlistSystem();
    initQRSystem();
    addGoogleMapInitialization(); // Google Maps инициализациясы
    
    // Бет ашылғанда матчтарды жүктеу
    if (authToken) {
        loadMatchesFromAPI();
    }
});

// ===== ГЛОБАЛДЫ ФУНКЦИЯЛАР =====
window.openKaspiPayment = openKaspiPayment;
window.closeKaspiModal = closeKaspiModal;
window.copyKaspiNumber = copyKaspiNumber;
window.copyHalykNumber = copyHalykNumber;
window.inviteToMatch = inviteToMatch;
window.refreshWeather = refreshWeather;
window.joinTournament = joinTournament;
window.joinMatch = joinMatch;
window.openWaitlist = openWaitlist;
window.closeWaitlist = closeWaitlist;
window.leaveWaitlist = leaveWaitlist;
window.openQRCheckin = openQRCheckin;
window.closeQRCheckin = closeQRCheckin;
window.downloadQRCode = downloadQRCode;
window.loadMatchesFromAPI = loadMatchesFromAPI;
window.createNewMatch = createNewMatch;
window.handleJoinMatch = handleJoinMatch;