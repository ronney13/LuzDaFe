window.luzTheme = {
    get: function () { return localStorage.getItem('luz-theme') || 'light'; },
    set: function (value) {
        localStorage.setItem('luz-theme', value);
        document.documentElement.setAttribute('data-theme', value);
    }
};
document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.setAttribute('data-theme', localStorage.getItem('luz-theme') || 'light');
});
