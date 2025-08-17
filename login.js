// ملف JavaScript لصفحة تسجيل الدخول

// تحميل الصفحة وإعداد الوظائف
document.addEventListener('DOMContentLoaded', function() {
    setupAuthForms();
    setupPasswordStrength();
    setupCityAutocomplete();
    setupFormValidation();
});

// إعداد نماذج المصادقة
function setupAuthForms() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const forgotPasswordForm = document.getElementById('forgot-password-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }
}

// إعداد مؤشر قوة كلمة المرور
function setupPasswordStrength() {
    const passwordInput = document.getElementById('register-password');
    if (!passwordInput) return;

    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strengthBar = document.querySelector('.strength-fill');
        const strengthText = document.querySelector('.strength-text');
        
        const strength = calculatePasswordStrength(password);
        
        strengthBar.style.width = strength.percentage + '%';
        strengthBar.style.background = strength.color;
        strengthText.textContent = strength.text;
    });
}

// حساب قوة كلمة المرور
function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];

    // الطول
    if (password.length >= 8) score += 25;
    else feedback.push('8 أحرف على الأقل');

    // الأحرف الكبيرة والصغيرة
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 25;
    else feedback.push('أحرف كبيرة وصغيرة');

    // الأرقام
    if (/\d/.test(password)) score += 25;
    else feedback.push('أرقام');

    // رموز خاصة
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 25;
    else feedback.push('رموز خاصة');

    let result = {
        percentage: score,
        color: '#e74c3c',
        text: 'ضعيفة'
    };

    if (score >= 75) {
        result.color = '#27ae60';
        result.text = 'قوية جداً';
    } else if (score >= 50) {
        result.color = '#f39c12';
        result.text = 'متوسطة';
    } else if (score >= 25) {
        result.color = '#e67e22';
        result.text = 'ضعيفة';
    }

    return result;
}

// إعداد الإكمال التلقائي للمدن
function setupCityAutocomplete() {
    const cityInput = document.getElementById('register-city');
    if (!cityInput) return;

    setupAutocomplete(cityInput);
}

// إعداد التحقق من صحة النماذج
function setupFormValidation() {
    // التحقق من تطابق كلمات المرور
    const passwordInput = document.getElementById('register-password');
    const confirmPasswordInput = document.getElementById('register-confirm-password');

    if (passwordInput && confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            if (this.value !== passwordInput.value) {
                this.setCustomValidity('كلمات المرور غير متطابقة');
            } else {
                this.setCustomValidity('');
            }
        });
    }

    // التحقق من رقم الهاتف السعودي
    const phoneInput = document.getElementById('register-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            const phoneRegex = /^07\d{8}$/;
            if (this.value && !phoneRegex.test(this.value)) {
                this.setCustomValidity('رقم الهاتف يجب أن يبدأ بـ 07 ويتكون من 10 أرقام');
            } else {
                this.setCustomValidity('');
            }
        });
    }
}

// عرض التبويب المحدد
function showTab(tabName) {
    // إخفاء جميع التبويبات
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });

    // إزالة الحالة النشطة من جميع الأزرار
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // إظهار التبويب المحدد
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // تفعيل الزر المحدد
    const selectedButton = document.querySelector(`[onclick="showTab('${tabName}')"]`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// تبديل إظهار/إخفاء كلمة المرور
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggleBtn = input.parentElement.querySelector('.toggle-password');
    const eyeIcon = toggleBtn.querySelector('.eye-icon');

    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.textContent = '🙈';
    } else {
        input.type = 'password';
        eyeIcon.textContent = '👁️';
    }
}

// معالجة تسجيل الدخول
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // إظهار مؤشر التحميل
    showLoading('login');

    // محاكاة طلب تسجيل الدخول
    setTimeout(() => {
        // التحقق من بيانات الاعتماد
        const user = validateCredentials(email, password);
        
        hideLoading('login');

        if (user) {
            // حفظ بيانات المستخدم
            if (rememberMe) {
                localStorage.setItem('rememberedUser', JSON.stringify(user));
            }
            sessionStorage.setItem('currentUser', JSON.stringify(user));

            showMessage('تم تسجيل الدخول بنجاح! جاري التوجيه...', 'success');
            
            // التوجيه إلى الصفحة الرئيسية
            setTimeout(() => {
                
            }, 1500);
        } else {
            showMessage('بيانات الاعتماد غير صحيحة. يرجى المحاولة مرة أخرى.', 'error');
        }
    }, 2000);
    window.location.href = 'index.html';
}

// معالجة إنشاء حساب جديد
function handleRegister(event) {
    event.preventDefault();
    
    const formData = {
        firstName: document.getElementById('register-firstname').value.trim(),
        lastName: document.getElementById('register-lastname').value.trim(),
        phone: document.getElementById('register-phone').value.trim(),
        email: document.getElementById('register-email').value.trim(),
        password: document.getElementById('register-password').value,
        confirmPassword: document.getElementById('register-confirm-password').value,
        city: document.getElementById('register-city').value.trim(),
        agreeTerms: document.getElementById('agree-terms').checked
    };

    // التحقق من صحة البيانات
    if (!validateRegistrationData(formData)) {
        return;
    }

    // إظهار مؤشر التحميل
    showLoading('register');

    // محاكاة طلب إنشاء الحساب
    setTimeout(() => {
        hideLoading('register');

        // إنشاء مستخدم جديد
        const newUser = {
            id: users.length + 1,
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            city: formData.city,
            rating: '★★★★★',
            joinDate: new Date().toISOString().split('T')[0]
        };

        // إضافة المستخدم إلى القائمة
        users.push(newUser);

        showMessage('تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول.', 'success');
        
        // التبديل إلى تبويب تسجيل الدخول
        setTimeout(() => {
            showTab('login');
            document.getElementById('login-email').value = formData.email;
        }, 1500);
    }, 3000);
}

// التحقق من بيانات الاعتماد
function validateCredentials(emailOrPhone, password) {
    // في التطبيق الحقيقي، سيتم التحقق من قاعدة البيانات
    const user = users.find(u => 
        u.email === emailOrPhone || 
        u.phone === emailOrPhone
    );

    // محاكاة التحقق من كلمة المرور (في الواقع ستكون مشفرة)
    if (user && password.length >= 6) {
        return user;
    }

    return null;
}

// التحقق من صحة بيانات التسجيل
function validateRegistrationData(data) {
    const errors = [];

    // التحقق من الحقول المطلوبة
    if (!data.firstName) errors.push('الاسم الأول مطلوب');
    if (!data.lastName) errors.push('اسم العائلة مطلوب');
    if (!data.phone) errors.push('رقم الهاتف مطلوب');
    if (!data.email) errors.push('البريد الإلكتروني مطلوب');
    if (!data.password) errors.push('كلمة المرور مطلوبة');
    if (!data.city) errors.push('المدينة مطلوبة');

    // التحقق من تطابق كلمات المرور
    if (data.password !== data.confirmPassword) {
        errors.push('كلمات المرور غير متطابقة');
    }

    // التحقق من قوة كلمة المرور
    if (data.password && data.password.length < 8) {
        errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
    }

    // التحقق من رقم الهاتف
    if (data.phone && !/^05\d{8}$/.test(data.phone)) {
        errors.push('رقم الهاتف غير صحيح');
    }

    // التحقق من البريد الإلكتروني
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }

    // التحقق من الموافقة على الشروط
    if (!data.agreeTerms) {
        errors.push('يجب الموافقة على الشروط والأحكام');
    }

    // التحقق من عدم وجود المستخدم مسبقاً
    const existingUser = users.find(u => u.email === data.email || u.phone === data.phone);
    if (existingUser) {
        errors.push('يوجد حساب مسجل بهذا البريد الإلكتروني أو رقم الهاتف');
    }

    // عرض الأخطاء إن وجدت
    if (errors.length > 0) {
        showMessage(errors.join('<br>'), 'error');
        return false;
    }

    return true;
}

// إظهار مؤشر التحميل
function showLoading(formType) {
    const form = document.getElementById(`${formType}-form`);
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    submitBtn.disabled = true;
}

// إخفاء مؤشر التحميل
function hideLoading(formType) {
    const form = document.getElementById(`${formType}-form`);
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    btnText.classList.remove('hidden');
    btnLoader.classList.add('hidden');
    submitBtn.disabled = false;
}

// عرض نافذة استعادة كلمة المرور
function showForgotPassword() {
    const modal = document.getElementById('forgot-password-modal');
    modal.classList.remove('hidden');
}

// إغلاق نافذة استعادة كلمة المرور
function closeForgotPassword() {
    const modal = document.getElementById('forgot-password-modal');
    modal.classList.add('hidden');
    document.getElementById('forgot-password-form').reset();
}

// معالجة استعادة كلمة المرور
function handleForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('forgot-email').value.trim();
    
    if (!email) {
        showMessage('يرجى إدخال البريد الإلكتروني', 'warning');
        return;
    }

    // التحقق من وجود المستخدم
    const user = users.find(u => u.email === email);
    
    if (user) {
        showMessage('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني', 'success');
    } else {
        showMessage('لم يتم العثور على حساب بهذا البريد الإلكتروني', 'error');
    }
    
    closeForgotPassword();
}

// تسجيل الدخول بـ Google
function loginWithGoogle() {
    showMessage('جاري التوجيه إلى Google...', 'info');
    // في التطبيق الحقيقي، سيتم التكامل مع Google OAuth
    setTimeout(() => {
        showMessage('تم إلغاء تسجيل الدخول بـ Google', 'warning');
    }, 2000);
}

// تسجيل الدخول بـ Apple
function loginWithApple() {
    showMessage('جاري التوجيه إلى Apple...', 'info');
    // في التطبيق الحقيقي، سيتم التكامل مع Apple Sign In
    setTimeout(() => {
        showMessage('تم إلغاء تسجيل الدخول بـ Apple', 'warning');
    }, 2000);
}

// عرض الشروط والأحكام
function showTerms() {
    const modal = createModal('الشروط والأحكام', `
        <div class="terms-content">
            <h4>شروط استخدام تطبيق صحرواي</h4>
            <div class="terms-text">
                <p><strong>1. القبول بالشروط</strong></p>
                <p>باستخدام تطبيق صحرواي، فإنك توافق على الالتزام بهذه الشروط والأحكام.</p>
                
                <p><strong>2. الاستخدام المسؤول</strong></p>
                <p>يجب استخدام التطبيق بطريقة مسؤولة وقانونية، مع احترام حقوق المستخدمين الآخرين.</p>
                
                <p><strong>3. السلامة والأمان</strong></p>
                <p>نحن ملتزمون بتوفير بيئة آمنة لجميع المستخدمين، ونتوقع منك المساهمة في ذلك.</p>
                
                <p><strong>4. المسؤولية</strong></p>
                <p>المستخدمون مسؤولون عن سلامتهم الشخصية وممتلكاتهم أثناء استخدام الخدمة.</p>
                
                <p><strong>5. التعديلات</strong></p>
                <p>نحتفظ بالحق في تعديل هذه الشروط في أي وقت مع إشعار مسبق.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// عرض سياسة الخصوصية
function showPrivacy() {
    const modal = createModal('سياسة الخصوصية', `
        <div class="privacy-content">
            <h4>سياسة خصوصية تطبيق صحرواي</h4>
            <div class="privacy-text">
                <p><strong>1. جمع المعلومات</strong></p>
                <p>نجمع المعلومات الضرورية لتقديم خدماتنا بشكل آمن وفعال.</p>
                
                <p><strong>2. استخدام المعلومات</strong></p>
                <p>نستخدم معلوماتك لتحسين الخدمة وضمان السلامة والتواصل معك.</p>
                
                <p><strong>3. مشاركة المعلومات</strong></p>
                <p>لا نشارك معلوماتك الشخصية مع أطراف ثالثة إلا بموافقتك أو عند الضرورة القانونية.</p>
                
                <p><strong>4. حماية البيانات</strong></p>
                <p>نستخدم تقنيات الأمان المتقدمة لحماية معلوماتك الشخصية.</p>
                
                <p><strong>5. حقوقك</strong></p>
                <p>لك الحق في الوصول إلى معلوماتك وتعديلها أو حذفها في أي وقت.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// عرض الدعم
function showSupport() {
    const modal = createModal('تواصل معنا', `
        <div class="support-content">
            <h4>كيف يمكننا مساعدتك؟</h4>
            <div class="support-options">
                <div class="support-option">
                    <span class="support-icon">📞</span>
                    <div>
                        <h5>الهاتف</h5>
                        <p>920000000</p>
                        <p class="text-muted">متاح 24/7</p>
                    </div>
                </div>
                
                <div class="support-option">
                    <span class="support-icon">📧</span>
                    <div>
                        <h5>البريد الإلكتروني</h5>
                        <p>support@sahrawi.com</p>
                        <p class="text-muted">نرد خلال 24 ساعة</p>
                    </div>
                </div>
                
                <div class="support-option">
                    <span class="support-icon">💬</span>
                    <div>
                        <h5>الدردشة المباشرة</h5>
                        <p>متاح في التطبيق</p>
                        <p class="text-muted">استجابة فورية</p>
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// إنشاء نافذة منبثقة
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    return modal;
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.querySelector('.modal-overlay:not(#forgot-password-modal)');
    if (modal) {
        modal.remove();
    }
}

// عرض رسالة للمستخدم
function showMessage(message, type = 'info') {
    const messageContainer = document.getElementById('message-container');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    messageContainer.appendChild(messageDiv);
    
    // إزالة الرسالة تلقائياً بعد 5 ثوان
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 5000);
}

// إعداد الإكمال التلقائي للمدن
function setupAutocomplete(input) {
    let currentFocus = -1;
    
    input.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        closeAllLists();
        
        if (!value) return;
        
        const matches = saudiCities.filter(city => 
            city.toLowerCase().includes(value)
        );
        
        if (matches.length === 0) return;
        
        const listDiv = document.createElement('div');
        listDiv.className = 'autocomplete-list';
        listDiv.id = this.id + '-autocomplete-list';
        
        matches.slice(0, 5).forEach((city, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'autocomplete-item';
            itemDiv.innerHTML = city;
            
            itemDiv.addEventListener('click', function() {
                input.value = city;
                closeAllLists();
            });
            
            listDiv.appendChild(itemDiv);
        });
        
        this.parentNode.appendChild(listDiv);
    });
    
    input.addEventListener('keydown', function(e) {
        const list = document.getElementById(this.id + '-autocomplete-list');
        if (!list) return;
        
        const items = list.getElementsByClassName('autocomplete-item');
        
        if (e.keyCode === 40) { // Arrow Down
            currentFocus++;
            addActive(items);
        } else if (e.keyCode === 38) { // Arrow Up
            currentFocus--;
            addActive(items);
        } else if (e.keyCode === 13) { // Enter
            e.preventDefault();
            if (currentFocus > -1 && items[currentFocus]) {
                items[currentFocus].click();
            }
        }
    });
    
    function addActive(items) {
        if (!items) return;
        removeActive(items);
        if (currentFocus >= items.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = items.length - 1;
        items[currentFocus].classList.add('active');
    }
    
    function removeActive(items) {
        for (let item of items) {
            item.classList.remove('active');
        }
    }
    
    function closeAllLists() {
        const lists = document.getElementsByClassName('autocomplete-list');
        for (let list of lists) {
            list.remove();
        }
        currentFocus = -1;
    }
    
    // إغلاق القوائم عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (e.target !== input) {
            closeAllLists();
        }
    });
}
