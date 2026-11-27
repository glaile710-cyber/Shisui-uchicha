const themeButton = document.getElementById('theme');
themeButton.addEventListener('click', function () {
    document.body.classList.toggle('light');
    themeButton.textContent = document.body.classList.contains('light') ? '☾' : '☀';
});
const buttons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
buttons.forEach(function (button) {
    button.addEventListener('click', function () {
        const category = button.dataset.filter;
        projects.forEach(function (project) {
            project.hidden = category !== 'all' && project.dataset.category !== category;
        });
        buttons.forEach(function (item) {
            item.setAttribute('aria-pressed', String(item === button));
        });
    });
});
