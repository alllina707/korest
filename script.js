document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var login = document.getElementById('login').value;
            var password = document.getElementById('password').value;
            var errorEl = document.getElementById('loginError');
            
            if (login === 'user123' && password === '123456') {
                window.location.href = 'dashboard.html';
            } else if (login === 'Admin' && password === 'KorokNET') {
                window.location.href = 'admin.html';
            } else {
                errorEl.classList.remove('d-none');
                setTimeout(function() {
                    errorEl.classList.add('d-none');
                }, 3000);
            }
        });
    }

    var registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var isValid = true;
            
            var fields = [
                { id: 'regLogin', test: /^[a-zA-Z0-9]{6,}$/ },
                { id: 'regPassword', test: /^.{8,}$/ },
                { id: 'regFio', test: /^[А-Яа-я\s]+$/ },
                { id: 'regPhone', test: /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/ },
                { id: 'regEmail', test: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }
            ];
            
            fields.forEach(function(field) {
                var el = document.getElementById(field.id);
                if (!field.test.test(el.value)) {
                    el.classList.add('is-invalid');
                    isValid = false;
                } else {
                    el.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                alert('Регистрация успешна! Теперь вы можете войти.');
                window.location.href = 'index.html';
            }
        });
        
        document.querySelectorAll('#registerForm .form-control').forEach(function(el) {
            el.addEventListener('input', function() {
                this.classList.remove('is-invalid');
            });
        });
    }

    document.querySelectorAll('.star').forEach(function(star) {
        star.addEventListener('click', function() {
            var rating = parseInt(this.dataset.rating);
            var container = this.closest('.rating-stars');
            container.querySelectorAll('.star').forEach(function(s) {
                s.classList.remove('active');
                if (parseInt(s.dataset.rating) <= rating) {
                    s.classList.add('active');
                }
            });
        });
        
        star.addEventListener('mouseenter', function() {
            var rating = parseInt(this.dataset.rating);
            var container = this.closest('.rating-stars');
            container.querySelectorAll('.star').forEach(function(s) {
                if (parseInt(s.dataset.rating) <= rating) {
                    s.style.color = '#f1c40f';
                } else {
                    s.style.color = '#ccc';
                }
            });
        });
        
        star.addEventListener('mouseleave', function() {
            var container = this.closest('.rating-stars');
            container.querySelectorAll('.star').forEach(function(s) {
                if (!s.classList.contains('active')) {
                    s.style.color = '#ccc';
                }
            });
        });
    });

    document.querySelectorAll('.review-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var modal = new bootstrap.Modal(document.getElementById('reviewModal'));
            modal.show();
        });
    });

    document.querySelectorAll('.filter-btn, .admin-filter').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var filter = this.dataset.filter;
            var parent = this.closest('.btn-group');
            parent.querySelectorAll('.btn').forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            
            var cards = document.querySelectorAll('.request-card, .admin-table tbody tr');
            cards.forEach(function(card) {
                var status = card.dataset.status;
                if (filter === 'all' || status === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    var requestForm = document.getElementById('requestForm');
    if (requestForm) {
        requestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var toast = new bootstrap.Toast(document.getElementById('successToast'));
            toast.show();
            setTimeout(function() {
                window.location.href = 'dashboard.html';
            }, 2000);
        });
    }
});

function changeStatus(btn, newStatus) {
    var row = btn.closest('tr');
    var statusBadge = row.querySelector('.badge');
    var statusMap = {
        'study': { text: 'Идет обучение', class: 'bg-warning text-dark' },
        'completed': { text: 'Обучение завершено', class: 'bg-success' }
    };
    
    statusBadge.textContent = statusMap[newStatus].text;
    statusBadge.className = 'badge ' + statusMap[newStatus].class;
    row.dataset.status = newStatus;
    
    var btnGroup = row.querySelector('.btn-group');
    if (newStatus === 'completed') {
        btnGroup.innerHTML = '<span class="text-muted small">Завершено</span>';
    } else if (newStatus === 'study') {
        btnGroup.innerHTML = '<button class="btn btn-success btn-sm" onclick="changeStatus(this, \'completed\')">Завершить</button>';
    }
    
    row.style.transition = 'background 0.3s ease';
    row.style.background = 'rgba(118, 159, 205, 0.1)';
    setTimeout(function() {
        row.style.background = '';
    }, 500);
}