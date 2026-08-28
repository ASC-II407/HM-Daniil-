document.querySelectorAll('.goal-button').forEach((button) => {
	button.addEventListener('click', (event) => {
		event.preventDefault();

		document.querySelectorAll('.goal-button').forEach((goalButton) => {
			goalButton.setAttribute('aria-pressed', String(goalButton === button));
		});
	});
});

const generateButton = document.querySelector('.generate-button');

if (generateButton) {
	generateButton.addEventListener('click', () => {
		generateButton.textContent = 'Меню готовится...';
		generateButton.disabled = true;

		window.setTimeout(() => {
			generateButton.textContent = 'Сгенерировать рецепты';
			generateButton.disabled = false;
		}, 1200);
	});
}
