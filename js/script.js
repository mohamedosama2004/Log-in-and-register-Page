// Regular Expressions
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const nameRegex = /^[a-zA-Z\s]{3,}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        // Get all users from localStorage
        function getUsers() {
            const users = localStorage.getItem('users');
            return users ? JSON.parse(users) : [];
        }

        // Save users to localStorage
        function saveUsers(users) {
            localStorage.setItem('users', JSON.stringify(users));
        }

        // Get current logged in user
        function getCurrentUser() {
            const user = localStorage.getItem('currentUser');
            return user ? JSON.parse(user) : null;
        }

        // Save current user
        function setCurrentUser(user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        }

        // Clear current user
        function clearCurrentUser() {
            localStorage.removeItem('currentUser');
        }

        // Show/Hide pages
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
        }

        // Show alert
        function showAlert(alertId, message, type) {
            const alert = document.getElementById(alertId);
            alert.textContent = message;
            alert.className = `alert alert-${type} show`;
            setTimeout(() => {
                alert.classList.remove('show');
            }, 3000);
        }

        // Show error message
        function showError(inputId, errorId, message) {
            const input = document.getElementById(inputId);
            const error = document.getElementById(errorId);
            input.classList.add('error');
            input.classList.remove('success');
            error.textContent = message;
            error.classList.add('show');
        }

        // Clear error message
        function clearError(inputId, errorId) {
            const input = document.getElementById(inputId);
            const error = document.getElementById(errorId);
            input.classList.remove('error');
            input.classList.add('success');
            error.classList.remove('show');
        }

        // Validate name
        function validateName(name) {
            if (!name.trim()) {
                return 'Name is required';
            }
            if (!nameRegex.test(name)) {
                return 'Name must be at least 3 characters and contain only letters';
            }
            return null;
        }

        // Validate email
        function validateEmail(email) {
            if (!email.trim()) {
                return 'Email is required';
            }
            if (!emailRegex.test(email)) {
                return 'Please enter a valid email address';
            }
            return null;
        }

        // Validate password
        function validatePassword(password) {
            if (!password) {
                return 'Password is required';
            }
            if (!passwordRegex.test(password)) {
                return 'Password must be at least 8 characters with uppercase, lowercase, and number';
            }
            return null;
        }

        // Check if user is already logged in
        function checkAuth() {
            const currentUser = getCurrentUser();
            if (currentUser) {
                document.getElementById('userName').textContent = currentUser.name;
                showPage('homePage');
            }
        }

        // Registration Form
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            
            let isValid = true;

            // Validate name
            const nameError = validateName(name);
            if (nameError) {
                showError('regName', 'regNameError', nameError);
                isValid = false;
            } else {
                clearError('regName', 'regNameError');
            }

            // Validate email
            const emailError = validateEmail(email);
            if (emailError) {
                showError('regEmail', 'regEmailError', emailError);
                isValid = false;
            } else {
                clearError('regEmail', 'regEmailError');
            }

            // Validate password
            const passwordError = validatePassword(password);
            if (passwordError) {
                showError('regPassword', 'regPasswordError', passwordError);
                isValid = false;
            } else {
                clearError('regPassword', 'regPasswordError');
            }

            if (!isValid) return;

            // Check if email already exists
            const users = getUsers();
            const existingUser = users.find(u => u.email === email.toLowerCase());
            
            if (existingUser) {
                showError('regEmail', 'regEmailError', 'Email already registered. Please use another email.');
                return;
            }

            // Register user
            const newUser = {
                name: name.trim(),
                email: email.toLowerCase(),
                password: password
            };
            
            users.push(newUser);
            saveUsers(users);

            // Show success message and redirect to login
            showAlert('registerAlert', 'Registration successful! Redirecting to login...', 'success');
            
            // Reset form
            document.getElementById('registerForm').reset();
            document.querySelectorAll('#registerPage input').forEach(input => {
                input.classList.remove('success', 'error');
            });

            setTimeout(() => {
                showPage('loginPage');
            }, 1500);
        });

        // Login Form
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            let isValid = true;

            // Validate email
            const emailError = validateEmail(email);
            if (emailError) {
                showError('loginEmail', 'loginEmailError', emailError);
                isValid = false;
            } else {
                clearError('loginEmail', 'loginEmailError');
            }

            // Validate password
            if (!password) {
                showError('loginPassword', 'loginPasswordError', 'Password is required');
                isValid = false;
            } else {
                clearError('loginPassword', 'loginPasswordError');
            }

            if (!isValid) return;

            // Check credentials
            const users = getUsers();
            const user = users.find(u => u.email === email.toLowerCase());
            
            if (!user) {
                showAlert('loginAlert', 'User not found. Please register first.', 'error');
                return;
            }

            if (user.password !== password) {
                showError('loginPassword', 'loginPasswordError', 'Incorrect password. Please try again.');
                return;
            }

            // Login successful
            setCurrentUser(user);
            document.getElementById('userName').textContent = user.name;
            
            showAlert('loginAlert', 'Login successful! Redirecting...', 'success');
            
            // Reset form
            document.getElementById('loginForm').reset();
            document.querySelectorAll('#loginPage input').forEach(input => {
                input.classList.remove('success', 'error');
            });

            setTimeout(() => {
                showPage('homePage');
            }, 1000);
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', function() {
            clearCurrentUser();
            showPage('loginPage');
            showAlert('loginAlert', 'You have been logged out successfully.', 'success');
        });

        // Navigation links
        document.getElementById('goToLogin').addEventListener('click', function(e) {
            e.preventDefault();
            showPage('loginPage');
        });

        document.getElementById('goToRegister').addEventListener('click', function(e) {
            e.preventDefault();
            showPage('registerPage');
        });

        // Real-time validation
        document.getElementById('regName').addEventListener('input', function() {
            if (this.value) {
                const error = validateName(this.value);
                if (error) {
                    showError('regName', 'regNameError', error);
                } else {
                    clearError('regName', 'regNameError');
                }
            }
        });

        document.getElementById('regEmail').addEventListener('input', function() {
            if (this.value) {
                const error = validateEmail(this.value);
                if (error) {
                    showError('regEmail', 'regEmailError', error);
                } else {
                    clearError('regEmail', 'regEmailError');
                }
            }
        });

        document.getElementById('regPassword').addEventListener('input', function() {
            if (this.value) {
                const error = validatePassword(this.value);
                if (error) {
                    showError('regPassword', 'regPasswordError', error);
                } else {
                    clearError('regPassword', 'regPasswordError');
                }
            }
        });

        checkAuth();