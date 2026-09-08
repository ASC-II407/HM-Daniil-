let selectedGoal = 'Здоровое питание';

document.querySelectorAll('.goal-button').forEach((button) => {
	button.addEventListener('click', (event) => {
		event.preventDefault();
		selectedGoal = button.textContent.trim();

		document.querySelectorAll('.goal-button').forEach((goalButton) => {
			goalButton.setAttribute('aria-pressed', String(goalButton === button));
		});
		activeRecipeFilter = selectedGoal;
		document.querySelectorAll('.recipe-filter').forEach((filter) => filter.classList.toggle('is-active', filter.dataset.filter === selectedGoal));
		renderRecipes();
	});
});

const sections = document.querySelectorAll('.view-section');
const navLinks = document.querySelectorAll('.nav-link');
const searchInput = document.querySelector('#recipe-search');
let recipeCards = [];
let activeRecipeFilter = 'all';

const recipes = [
	{ title: 'Салат с лососем и авокадо', goal: 'Здоровое питание', tag: 'Высокий белок', time: 20, calories: 450, level: 'Легко', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=85', ingredients: ['Лосось — 150 г', 'Авокадо — 1/2 шт.', 'Листья салата — 80 г', 'Лимон — 1/2 шт.'], steps: ['Нарежьте авокадо и салат.', 'Запеките лосось 12 минут при 190°C.', 'Соберите салат и заправьте лимонным соком.'], substitutions: 'Лосось можно заменить тунцом, авокадо — оливковым маслом.' },
	{ title: 'Овощное рагу с чесноком', goal: 'Похудение', tag: 'До 30 минут', time: 25, calories: 320, level: 'Новичок', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85', ingredients: ['Кабачок — 1 шт.', 'Перец — 1 шт.', 'Помидоры — 2 шт.', 'Чеснок — 2 зубчика'], steps: ['Нарежьте овощи кубиками.', 'Тушите овощи 20 минут под крышкой.', 'Добавьте чеснок и зелень перед подачей.'], substitutions: 'Кабачок можно заменить баклажаном или брокколи.' },
	{ title: 'Курица на подушке из шпината', goal: 'Набор массы', tag: 'Много белка', time: 15, calories: 380, level: 'Легко', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85', ingredients: ['Куриное филе — 180 г', 'Шпинат — 100 г', 'Йогурт — 2 ст. л.', 'Чеснок — 1 зубчик'], steps: ['Обжарьте филе до готовности.', 'Прогрейте шпинат с чесноком.', 'Подавайте курицу со шпинатом и йогуртом.'], substitutions: 'Курицу можно заменить индейкой или тофу.' },
	{ title: 'Овсянка с бананом и орехами', goal: 'Набор массы', tag: 'Энергия', time: 10, calories: 520, level: 'Легко', image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=85', ingredients: ['Овсянка — 80 г', 'Молоко — 250 мл', 'Банан — 1 шт.', 'Орехи — 20 г'], steps: ['Сварите овсянку на молоке.', 'Добавьте банан кружочками.', 'Посыпьте орехами.'], substitutions: 'Молоко можно заменить растительным, орехи — семенами.' },
	{ title: 'Гречка с индейкой', goal: 'Набор массы', tag: 'Белок', time: 30, calories: 610, level: 'Средне', image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=700&q=85', ingredients: ['Гречка — 80 г', 'Филе индейки — 180 г', 'Морковь — 1 шт.', 'Лук — 1/2 шт.'], steps: ['Отварите гречку.', 'Обжарьте индейку с луком и морковью.', 'Смешайте и прогрейте 2 минуты.'], substitutions: 'Индейку можно заменить курицей, гречку — булгуром.' },
	{ title: 'Творожная миска с ягодами', goal: 'Здоровое питание', tag: 'Завтрак', time: 5, calories: 340, level: 'Легко', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85', ingredients: ['Творог 5% — 200 г', 'Ягоды — 100 г', 'Йогурт — 2 ст. л.', 'Семена чиа — 1 ч. л.'], steps: ['Выложите творог в миску.', 'Добавьте йогурт и ягоды.', 'Посыпьте семенами чиа.'], substitutions: 'Ягоды можно заменить яблоком или персиком.' },
	{ title: 'Суп-пюре из чечевицы', goal: 'Похудение', tag: 'Клетчатка', time: 35, calories: 290, level: 'Средне', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=85', ingredients: ['Чечевица — 100 г', 'Морковь — 1 шт.', 'Лук — 1 шт.', 'Овощной бульон — 600 мл'], steps: ['Промойте чечевицу.', 'Варите все ингредиенты 25 минут.', 'Измельчите блендером до кремовой текстуры.'], substitutions: 'Чечевицу можно заменить нутом.' },
	{ title: 'Рисовый боул с яйцом', goal: 'Здоровое питание', tag: 'Сбалансировано', time: 20, calories: 430, level: 'Легко', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85', ingredients: ['Рис — 100 г', 'Яйца — 2 шт.', 'Огурец — 1 шт.', 'Соевый соус — 1 ч. л.'], steps: ['Отварите рис.', 'Приготовьте яйца желаемой степени.', 'Соберите боул с огурцом и соусом.'], substitutions: 'Рис можно заменить киноа или булгуром.' },
	{ title: 'Запеченная рыба с овощами', goal: 'Похудение', tag: 'Легкий ужин', time: 30, calories: 360, level: 'Легко', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=85', ingredients: ['Белая рыба — 180 г', 'Брокколи — 150 г', 'Помидоры — 1 шт.', 'Оливковое масло — 1 ч. л.'], steps: ['Выложите рыбу и овощи в форму.', 'Добавьте масло и специи.', 'Запекайте 20 минут при 200°C.'], substitutions: 'Белую рыбу можно заменить лососем.' },
	{ title: 'Паста с курицей и томатами', goal: 'Здоровое питание', tag: 'Семейный ужин', time: 25, calories: 560, level: 'Легко', image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=700&q=85', ingredients: ['Паста — 100 г', 'Курица — 150 г', 'Помидоры — 2 шт.', 'Базилик — 10 г'], steps: ['Отварите пасту.', 'Обжарьте курицу и помидоры.', 'Смешайте с пастой и базиликом.'], substitutions: 'Пасту можно заменить цельнозерновой или безглютеновой.' },
	{ title: 'Омлет со шпинатом', goal: 'Похудение', tag: 'Быстрый завтрак', time: 10, calories: 260, level: 'Новичок', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85', ingredients: ['Яйца — 2 шт.', 'Шпинат — 60 г', 'Помидоры — 1 шт.', 'Масло — 1 ч. л.'], steps: ['Взбейте яйца.', 'Прогрейте шпинат и помидоры.', 'Залейте яйцами и готовьте под крышкой.'], substitutions: 'Яйца можно заменить тофу для веганской версии.' },
	{ title: 'Нут с овощами и тахини', goal: 'Здоровое питание', tag: 'Растительный белок', time: 20, calories: 410, level: 'Легко', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85', ingredients: ['Нут — 150 г', 'Огурец — 1 шт.', 'Помидоры — 2 шт.', 'Тахини — 1 ст. л.'], steps: ['Промойте нут.', 'Нарежьте овощи.', 'Смешайте все продукты с тахини.'], substitutions: 'Нут можно заменить фасолью или чечевицей.' }
];

function renderRecipes() {
	const grid = document.querySelector('#recipe-grid');
	const query = searchInput.value.trim().toLowerCase();
	const filtered = recipes.filter((recipe) => {
		const matchesGoal = activeRecipeFilter === 'all' || recipe.goal === activeRecipeFilter;
		const matchesSearch = !query || `${recipe.title} ${recipe.tag} ${recipe.goal} ${recipe.ingredients.join(' ')}`.toLowerCase().includes(query);
		const matchesPantry = !document.querySelector('#pantry-only').checked || recipe.ingredients.some((ingredient) => pantry.some((item) => ingredient.toLowerCase().includes(item.toLowerCase())));
		return matchesGoal && matchesSearch && matchesPantry;
	});
	grid.innerHTML = filtered.map((recipe) => `<article class="recipe-card" data-recipe="${recipe.title.toLowerCase()}"><div class="recipe-image-wrap"><img src="${recipe.image}" alt="${recipe.title}"><span class="recipe-tag">${recipe.tag}</span></div><div class="recipe-content"><h3>${recipe.title}</h3><div class="recipe-meta"><span>◷ ${recipe.time} мин</span><span>◉ ${recipe.calories} ккал</span><span>⚑ ${recipe.level}</span></div><div class="recipe-progress"></div><button class="recipe-button" type="button" data-recipe-title="${recipe.title}">Смотреть рецепт</button></div></article>`).join('') || '<p class="recipe-empty">По этим параметрам рецептов пока нет.</p>';
	recipeCards = grid.querySelectorAll('.recipe-card');
}

function showView(view) {
	sections.forEach((section) => {
		section.hidden = !section.dataset.section.split(' ').includes(view);
	});
	navLinks.forEach((link) => link.classList.toggle('active-nav', link.dataset.view === view));
	window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach((link) => link.addEventListener('click', (event) => {
	event.preventDefault();
	showView(link.dataset.view);
	history.replaceState(null, '', link.hash);
}));

searchInput.addEventListener('input', () => {
	const query = searchInput.value.trim().toLowerCase();
	showView('recipes');
	renderRecipes();
});

const pantry = JSON.parse(localStorage.getItem('pantry') || '["Курица", "Шпинат", "Чеснок"]');
const pantryList = document.querySelector('#pantry-list');
const homePantryList = document.querySelector('#home-pantry-list');
const pantryCount = document.querySelector('#pantry-count');
const ingredientInput = document.querySelector('#ingredient-input');
const addIngredientButton = document.querySelector('#add-ingredient');

function ingredientCountLabel(count) {
	if (count === 1) return '1 ингредиент';
	if (count > 1 && count < 5) return `${count} ингредиента`;
	return `${count} ингредиентов`;
}

function createPantryItem(item, index, className) {
	const wrapper = document.createElement('span');
	wrapper.className = className;
	const name = document.createElement('b');
	name.className = 'product-name';
	name.textContent = item;
	const removeButton = document.createElement('button');
	removeButton.type = 'button';
	removeButton.className = 'pantry-remove';
	removeButton.dataset.index = String(index);
	removeButton.setAttribute('aria-label', `Удалить ${item}`);
	removeButton.textContent = '×';
	wrapper.append(name, removeButton);
	return wrapper;
}

function renderPantry() {
	pantryList.innerHTML = '';
	homePantryList.innerHTML = '';
	pantry.forEach((item, index) => {
		pantryList.append(createPantryItem(item, index, 'pantry-item'));
		homePantryList.append(createPantryItem(item, index, 'Active13'));
	});
	if (!pantry.length) {
		pantryList.innerHTML = '<p>Кладовая пока пуста.</p>';
		homePantryList.innerHTML = '<p class="empty-pantry">Добавьте первый продукт.</p>';
	}
	pantryCount.textContent = ingredientCountLabel(pantry.length);
	localStorage.setItem('pantry', JSON.stringify(pantry));
}

function addIngredients(value) {
	const items = value.split(',').map((item) => item.trim()).filter(Boolean);
	items.forEach((item) => {
		const existingItem = pantry.find((pantryItem) => pantryItem.toLowerCase() === item.toLowerCase());
		if (!existingItem) pantry.push(item);
	});
	ingredientInput.value = '';
	renderPantry();
}

addIngredientButton.addEventListener('click', () => addIngredients(ingredientInput.value));
ingredientInput.addEventListener('keydown', (event) => {
	if (event.key === 'Enter') {
		event.preventDefault();
		addIngredients(ingredientInput.value);
	}
});
document.querySelectorAll('.popular-ingredient').forEach((button) => {
	button.addEventListener('click', () => addIngredients(button.textContent));
});

function removePantryItem(event) {
	if (event.target.classList.contains('pantry-remove')) {
		pantry.splice(Number(event.target.dataset.index), 1);
	}
	renderPantry();
}
pantryList.addEventListener('click', removePantryItem);
homePantryList.addEventListener('click', removePantryItem);
renderPantry();
renderRecipes();

document.querySelectorAll('.recipe-filter').forEach((filter) => {
	filter.addEventListener('click', () => {
		activeRecipeFilter = filter.dataset.filter;
		document.querySelectorAll('.recipe-filter').forEach((item) => item.classList.toggle('is-active', item === filter));
		renderRecipes();
	});
});
document.querySelector('#pantry-only').addEventListener('change', renderRecipes);

const recipeDialog = document.querySelector('#recipe-dialog');
const recipeDialogContent = document.querySelector('#recipe-dialog-content');

function openRecipeDetails(title) {
	const recipe = recipes.find((item) => item.title === title);
	if (!recipe) return;
	const protein = Math.round(recipe.calories * (recipe.goal === 'Набор массы' ? 0.09 : 0.07));
	const description = recipe.goal === 'Похудение' ? 'Легкое блюдо с большим количеством овощей и умеренной калорийностью.' : recipe.goal === 'Набор массы' ? 'Питательное блюдо с белком и энергией для восстановления и роста.' : 'Сбалансированное блюдо для разнообразного ежедневного питания.';
	const equipment = recipe.title.includes('Суп') ? 'Кастрюля, блендер, нож' : recipe.title.includes('Запеч') ? 'Форма для запекания, духовка, нож' : 'Сковорода или миска, нож, разделочная доска';
	recipeDialogContent.innerHTML = `<span class="recipe-dialog-tag">${recipe.goal}</span><h2>${recipe.title}</h2><p class="recipe-description">${description}</p><div class="recipe-dialog-meta"><span>Подготовка: 10 мин</span><span>Готовка: ${recipe.time} мин</span><span>Порции: 2</span><span>${recipe.calories} ккал</span></div><div class="recipe-nutrition"><strong>Примерно на порцию</strong><span>Белки: ${protein} г</span><span>Жиры: ${Math.round(recipe.calories * 0.03)} г</span><span>Углеводы: ${Math.round(recipe.calories * 0.12)} г</span></div><h3>Ингредиенты</h3><ul>${recipe.ingredients.map((item) => `<li>${item}</li>`).join('')}</ul><h3>Оборудование</h3><p>${equipment}</p><h3>Приготовление</h3><ol>${recipe.steps.map((item, index) => `<li><strong>Шаг ${index + 1}.</strong> ${item}</li>`).join('')}</ol><h3>Замены и советы</h3><p>${recipe.substitutions}</p><p class="recipe-tip">Совет KitchenWise: проверьте продукты в Pantry перед началом приготовления и подготовьте ингредиенты заранее.</p>`;
	recipeDialog.showModal();
}

document.querySelector('#recipe-grid').addEventListener('click', (event) => {
	const button = event.target.closest('[data-recipe-title]');
	if (button) openRecipeDetails(button.dataset.recipeTitle);
});
document.querySelector('#close-recipe-dialog').addEventListener('click', () => recipeDialog.close());
recipeDialog.addEventListener('click', (event) => {
	if (event.target === recipeDialog) recipeDialog.close();
});

const profileName = document.querySelector('#profile-name');
const profileEmail = document.querySelector('#profile-email');
const accountList = document.querySelector('#account-list');
const profileStatus = document.querySelector('#profile-status');
const accounts = JSON.parse(localStorage.getItem('accounts') || '{}');
const legacyEmail = localStorage.getItem('profileEmail');
let activeEmail = localStorage.getItem('activeAccount') || legacyEmail || '';

if (legacyEmail && !accounts[legacyEmail]) accounts[legacyEmail] = { name: 'Мой аккаунт', email: legacyEmail };

function saveAccounts() {
	localStorage.setItem('accounts', JSON.stringify(accounts));
	localStorage.setItem('activeAccount', activeEmail);
	localStorage.setItem('profileEmail', activeEmail);
}

function renderAccounts() {
	accountList.innerHTML = '';
	Object.values(accounts).forEach((account) => {
		const item = document.createElement('div');
		item.className = `account-item${account.email === activeEmail ? ' is-active' : ''}`;
		const details = document.createElement('div');
		details.innerHTML = `<strong></strong><small></small>`;
		details.querySelector('strong').textContent = account.name;
		details.querySelector('small').textContent = account.email;
		const switchButton = document.createElement('button');
		switchButton.type = 'button';
		switchButton.className = 'account-switch';
		switchButton.textContent = account.email === activeEmail ? 'Активен' : 'Переключить';
		switchButton.disabled = account.email === activeEmail;
		switchButton.addEventListener('click', () => selectAccount(account.email));
		const removeButton = document.createElement('button');
		removeButton.type = 'button';
		removeButton.className = 'account-remove';
		removeButton.textContent = 'Удалить';
		removeButton.addEventListener('click', () => removeAccount(account.email));
		item.append(details, switchButton, removeButton);
		accountList.append(item);
	});
}

function selectAccount(email) {
	activeEmail = email;
	profileName.value = accounts[email].name;
	profileEmail.value = email;
	profileStatus.textContent = `Выбран аккаунт ${email}`;
	saveAccounts();
	renderAccounts();
}

function removeAccount(email) {
	delete accounts[email];
	if (activeEmail === email) {
		activeEmail = Object.keys(accounts)[0] || '';
		if (activeEmail) selectAccount(activeEmail);
	}
	saveAccounts();
	renderAccounts();
}

if (activeEmail && accounts[activeEmail]) selectAccount(activeEmail);
renderAccounts();
document.querySelector('#profile-form').addEventListener('submit', (event) => {
	event.preventDefault();
	const email = profileEmail.value.trim().toLowerCase();
	const name = profileName.value.trim();
	accounts[email] = { name, email };
	activeEmail = email;
	saveAccounts();
	renderAccounts();
	profileStatus.textContent = 'Аккаунт сохранен и выбран';
});

const settingsPanel = document.querySelector('#settings-panel');
document.querySelector('#settings-button').addEventListener('click', () => {
	settingsPanel.classList.toggle('is-open');
	settingsPanel.setAttribute('aria-hidden', String(!settingsPanel.classList.contains('is-open')));
});
document.querySelector('#close-settings').addEventListener('click', () => settingsPanel.classList.remove('is-open'));
const themeToggle = document.querySelector('#theme-toggle');
themeToggle.checked = localStorage.getItem('theme') === 'dark';
document.body.classList.toggle('dark-theme', themeToggle.checked);
themeToggle.addEventListener('change', () => {
	document.body.classList.toggle('dark-theme', themeToggle.checked);
	localStorage.setItem('theme', themeToggle.checked ? 'dark' : 'light');
});
const compactToggle = document.querySelector('#compact-toggle');
compactToggle.checked = localStorage.getItem('compactMode') === 'true';
document.body.classList.toggle('compact-mode', compactToggle.checked);
compactToggle.addEventListener('change', () => {
	document.body.classList.toggle('compact-mode', compactToggle.checked);
	localStorage.setItem('compactMode', String(compactToggle.checked));
});

const notificationsToggle = document.querySelector('#notifications-toggle');
notificationsToggle.checked = localStorage.getItem('notificationsEnabled') !== 'false';
notificationsToggle.addEventListener('change', () => {
	localStorage.setItem('notificationsEnabled', String(notificationsToggle.checked));
	notificationToast.classList.toggle('is-visible', notificationsToggle.checked && localStorage.getItem('notificationsRead') !== 'true');
});
const animationsToggle = document.querySelector('#animations-toggle');
animationsToggle.checked = localStorage.getItem('animationsEnabled') !== 'false';
document.body.classList.toggle('no-animations', !animationsToggle.checked);
animationsToggle.addEventListener('change', () => {
	document.body.classList.toggle('no-animations', !animationsToggle.checked);
	localStorage.setItem('animationsEnabled', String(animationsToggle.checked));
});
const fontSizeSelect = document.querySelector('#font-size-select');
fontSizeSelect.value = localStorage.getItem('fontSize') || 'normal';
document.body.classList.toggle('large-text', fontSizeSelect.value === 'large');
fontSizeSelect.addEventListener('change', () => {
	document.body.classList.toggle('large-text', fontSizeSelect.value === 'large');
	localStorage.setItem('fontSize', fontSizeSelect.value);
});

const notificationButton = document.querySelector('#notifications-button');
const notificationToast = document.querySelector('#notification-toast');
if (localStorage.getItem('notificationsRead') === 'true') {
	notificationButton.classList.add('notifications-read');
	notificationToast.classList.remove('is-visible');
}
notificationButton.addEventListener('click', () => {
	notificationButton.classList.add('notifications-read');
	notificationToast.classList.remove('is-visible');
	localStorage.setItem('notificationsRead', 'true');
});

const generateButton = document.querySelector('.generate-button');
const aiPanel = document.querySelector('#ai-panel');
const aiMessages = document.querySelector('#ai-messages');
const aiChatForm = document.querySelector('#ai-chat-form');
const aiChatInput = document.querySelector('#ai-chat-input');
const aiConversation = [];
const AI_API_URL = window.AI_API_URL || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://localhost:3000/api/chat' : 'https://REPLACE_WITH_RENDER_SERVICE.onrender.com/api/chat');

function addAiMessage(text, author) {
	const message = document.createElement('p');
	message.className = `ai-message ${author}`;
	message.textContent = text;
	aiMessages.append(message);
	aiMessages.scrollTop = aiMessages.scrollHeight;
}

function getGoalAdvice() {
	if (selectedGoal === 'Похудение') return 'с умеренной калорийностью и большим количеством овощей';
	if (selectedGoal === 'Набор массы') return 'с дополнительным белком и сложными углеводами';
	return 'с хорошим балансом белков, овощей и полезных жиров';
}

function generateAiMenu() {
	const availableProducts = pantry.length ? pantry.join(', ') : 'пока без продуктов из кладовой';
	const mainProduct = pantry[0] || 'овощей и бобовых';
	const title = selectedGoal === 'Набор массы' ? `Белковый боул с ${mainProduct.toLowerCase()}` : selectedGoal === 'Похудение' ? `Легкий боул с ${mainProduct.toLowerCase()}` : `Сбалансированная тарелка с ${mainProduct.toLowerCase()}`;
	addAiMessage(`Цель: ${selectedGoal}. Я составил меню ${getGoalAdvice()}.`, 'ai');
	addAiMessage(`${title}. Используем: ${availableProducts}. Добавьте крупу или источник белка, если их не хватает.`, 'ai');
	addAiMessage('Приготовление: нарежьте продукты, приготовьте белковую основу, добавьте овощи и завершите блюдо крупой или полезным соусом.', 'ai');
}

function openAiAssistant() {
	aiPanel.hidden = false;
	aiPanel.classList.add('is-open');
	aiMessages.innerHTML = '';
	generateAiMenu();
	aiChatInput.focus();
}

function getAssistantAnswer(question) {
	const normalizedQuestion = question.toLowerCase().replace(/[!?.,]/g, ' ').replace(/\s+/g, ' ').trim();
	const products = pantry.join(', ') || 'пока пустая кладовая';

	if (/^(привет|здравствуй|добрый день|доброе утро|добрый вечер|хай|hello|hi)(?:\s|$)/.test(normalizedQuestion)) {
		return `Привет! Я ваш кухонный помощник. Сейчас выбрана цель «${selectedGoal}», а в Pantry: ${products}. Чем помочь?`;
	}
	if (normalizedQuestion.includes('как дела') || normalizedQuestion.includes('как ты')) {
		return 'Отлично, спасибо! Готов разобрать рецепт, продукты, калории или составить меню под вашу цель.';
	}
	if (normalizedQuestion.includes('спасибо') || normalizedQuestion.includes('благодар')) {
		return 'Пожалуйста! Обращайтесь, если понадобится изменить рецепт или подобрать замену продукту.';
	}
	if (normalizedQuestion.includes('кто ты') || normalizedQuestion.includes('что ты умеешь') || normalizedQuestion.includes('помоги')) {
		return 'Я кухонный AI-помощник. Я учитываю вашу цель и Pantry, объясняю рецепты, предлагаю замены и помогаю планировать питание.';
	}
	if (normalizedQuestion.includes('калори')) {
		return selectedGoal === 'Похудение' ? 'Для похудения ориентируйтесь на умеренный дефицит калорий, достаточный белок и овощи в каждом приеме пищи. Точную норму лучше считать по возрасту, росту, весу и активности.' : 'Калорийность лучше считать по порциям и вашему дневному плану. Я могу помочь разобрать состав конкретного блюда.';
	}
	if (normalizedQuestion.includes('белок') || normalizedQuestion.includes('протеин')) {
		return `Для цели «${selectedGoal}» добавьте источник белка: курицу, рыбу, яйца, творог, тофу или бобовые. В вашей Pantry сейчас: ${products}.`;
	}
	if (normalizedQuestion.includes('похуд') || normalizedQuestion.includes('сброс')) {
		return 'Для похудения важны умеренный дефицит калорий, белок, овощи, вода и удобный режим, которого можно придерживаться. Не нужно полностью исключать углеводы.';
	}
	if (normalizedQuestion.includes('набора') || normalizedQuestion.includes('набрать') || normalizedQuestion.includes('массу')) {
		return 'Для набора массы добавляйте калории постепенно, включайте белок в каждый прием пищи и сочетайте его со сложными углеводами: крупами, картофелем или цельнозерновым хлебом.';
	}
	if (normalizedQuestion.includes('замен')) {
		return 'Мясо можно заменить бобовыми или тофу, рис — гречкой или булгуром, сливочный соус — йогуртом без сахара. Напишите конкретный продукт, и я подберу точную замену.';
	}
	if (normalizedQuestion.includes('рецепт') || normalizedQuestion.includes('приготов')) {
		return `Могу предложить блюдо из Pantry: ${products}. Выберите цель «${selectedGoal}» или напишите, какой продукт нужно использовать первым.`;
	}
	return 'Я понял вопрос, но для точного ответа мне нужен контекст. Спросите, например: «что приготовить из продуктов Pantry», «чем заменить рис», «сколько белка добавить» или «как составить меню для похудения». Для ответов на любые общие темы нужно подключить внешнюю языковую модель через защищённый сервер и API.';
}

async function requestAiAnswer(question) {
	try {
		const response = await fetch(AI_API_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				goal: selectedGoal,
				pantry,
				messages: aiConversation
			})
		});
		if (!response.ok) throw new Error('AI backend is unavailable');
		const data = await response.json();
		if (!data.answer) throw new Error('Empty AI response');
		return data.answer;
	} catch {
		return getAssistantAnswer(question);
	}
}

if (generateButton) {
	generateButton.addEventListener('click', () => {
		generateButton.textContent = 'Меню готовится...';
		generateButton.disabled = true;

		window.setTimeout(() => {
			generateButton.textContent = 'Сгенерировать рецепты';
			generateButton.disabled = false;
			openAiAssistant();
		}, 1200);
	});
}

document.querySelector('#close-ai').addEventListener('click', () => {
	aiPanel.classList.remove('is-open');
	aiPanel.hidden = true;
});

aiChatForm.addEventListener('submit', async (event) => {
	event.preventDefault();
	const question = aiChatInput.value.trim();
	if (!question) return;
	addAiMessage(question, 'user');
	aiChatInput.value = '';
	aiConversation.push({ role: 'user', content: question });
	aiChatInput.disabled = true;
	const answer = await requestAiAnswer(question);
	aiConversation.push({ role: 'assistant', content: answer });
	addAiMessage(answer, 'ai');
	aiChatInput.disabled = false;
	aiChatInput.focus();
});
