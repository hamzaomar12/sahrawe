// ملف JavaScript لصفحة الملف الشخصي

// تحميل الصفحة وإعداد الوظائف
document.addEventListener('DOMContentLoaded', function() {
    setupProfileForms();
    loadUserProfile();
});

// إعداد نماذج الملف الشخصي
function setupProfileForms() {
    const profileForm = document.getElementById('profile-form');
    const carForm = document.getElementById('car-form');

    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileSubmit);
    }

    if (carForm) {
        carForm.addEventListener('submit', handleCarSubmit);
    }
}

// تحميل بيانات المستخدم
function loadUserProfile() {
    // بيانات المستخدم الحالي (في التطبيق الحقيقي ستأتي من قاعدة البيانات)
    const currentUser = users.find(user => user.id === 1) || users[0];
    
    if (currentUser) {
        // تحديث معلومات الرأس
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-avatar').textContent = currentUser.name.charAt(0);
        
        // تحديث حقول النموذج
        document.getElementById('profile-fullname').value = currentUser.name;
        document.getElementById('profile-phone').value = currentUser.phone;
        document.getElementById('profile-email').value = currentUser.email || 'mohammed@example.com';
        document.getElementById('profile-city').value = currentUser.city || 'الرياض';
    }
}

// معالجة إرسال نموذج المعلومات الشخصية
function handleProfileSubmit(event) {
    event.preventDefault();
    
    const formData = {
        fullname: document.getElementById('profile-fullname').value.trim(),
        phone: document.getElementById('profile-phone').value.trim(),
        email: document.getElementById('profile-email').value.trim(),
        city: document.getElementById('profile-city').value.trim()
    };

    // التحقق من صحة البيانات
    if (!validateProfileData(formData)) {
        return;
    }

    // حفظ البيانات
    saveProfileData(formData);
}

// معالجة إرسال نموذج معلومات السيارة
function handleCarSubmit(event) {
    event.preventDefault();
    
    const formData = {
        make: document.getElementById('car-make').value.trim(),
        model: document.getElementById('car-model').value.trim(),
        color: document.getElementById('car-color').value.trim(),
        seats: document.getElementById('car-seats').value
    };

    // حفظ معلومات السيارة
    saveCarData(formData);
}

// التحقق من صحة البيانات الشخصية
function validateProfileData(data) {
    const errors = [];

    // التحقق من الاسم
    if (!data.fullname || data.fullname.length < 2) {
        errors.push('الاسم الكامل مطلوب ويجب أن يكون أكثر من حرفين');
    }

    // التحقق من رقم الهاتف
    if (!data.phone) {
        errors.push('رقم الهاتف مطلوب');
    } else if (!/^05\d{8}$/.test(data.phone)) {
        errors.push('رقم الهاتف يجب أن يبدأ بـ 05 ويتكون من 10 أرقام');
    }

    // التحقق من البريد الإلكتروني
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }

    // عرض الأخطاء إن وجدت
    if (errors.length > 0) {
        showMessage(errors.join('<br>'), 'error');
        return false;
    }

    return true;
}

// حفظ البيانات الشخصية
function saveProfileData(data) {
    // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
    // هنا سنحدث البيانات محلياً
    
    const currentUser = users.find(user => user.id === 1);
    if (currentUser) {
        currentUser.name = data.fullname;
        currentUser.phone = data.phone;
        currentUser.email = data.email;
        currentUser.city = data.city;
    }

    // تحديث اسم المستخدم في الرأس
    document.getElementById('profile-name').textContent = data.fullname;
    document.getElementById('profile-avatar').textContent = data.fullname.charAt(0);

    showMessage('تم حفظ المعلومات الشخصية بنجاح', 'success');
}

// حفظ معلومات السيارة
function saveCarData(data) {
    // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
    showMessage('تم حفظ معلومات السيارة بنجاح', 'success');
}

// تقييم رحلة
function rateTrip(tripId) {
    const modal = createModal('تقييم الرحلة', `
        <div class="rating-modal">
            <h4>كيف كانت تجربتك في هذه الرحلة؟</h4>
            
            <div class="rating-section">
                <label>التقييم العام:</label>
                <div class="star-rating" id="overall-rating">
                    <span class="star" data-rating="1">★</span>
                    <span class="star" data-rating="2">★</span>
                    <span class="star" data-rating="3">★</span>
                    <span class="star" data-rating="4">★</span>
                    <span class="star" data-rating="5">★</span>
                </div>
            </div>
            
            <div class="form-group">
                <label for="rating-comment">تعليق (اختياري):</label>
                <textarea id="rating-comment" rows="3" placeholder="شاركنا رأيك في الرحلة..."></textarea>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="submitRating(${tripId})">إرسال التقييم</button>
                <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);

    // إعداد تقييم النجوم
    setupStarRating();
}

// إعداد تقييم النجوم
function setupStarRating() {
    const stars = document.querySelectorAll('.star-rating .star');
    let selectedRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.rating);
            updateStarDisplay(selectedRating);
        });

        star.addEventListener('mouseover', function() {
            const hoverRating = parseInt(this.dataset.rating);
            updateStarDisplay(hoverRating);
        });
    });

    document.querySelector('.star-rating').addEventListener('mouseleave', function() {
        updateStarDisplay(selectedRating);
    });

    function updateStarDisplay(rating) {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
}

// إرسال التقييم
function submitRating(tripId) {
    const rating = document.querySelectorAll('.star-rating .star.active').length;
    const comment = document.getElementById('rating-comment').value.trim();

    if (rating === 0) {
        showMessage('يرجى اختيار تقييم', 'warning');
        return;
    }

    // في التطبيق الحقيقي، سيتم إرسال التقييم إلى الخادم
    showMessage('شكراً لك! تم إرسال تقييمك بنجاح', 'success');
    closeModal();
}

// حجز رحلة مشابهة
function bookAgain(tripId) {
    // البحث عن الرحلة الأصلية
    const originalTrip = trips.find(t => t.id === tripId);
    if (!originalTrip) {
        showMessage('لم يتم العثور على تفاصيل الرحلة', 'error');
        return;
    }

    // الانتقال إلى صفحة البحث مع معايير الرحلة الأصلية
    const searchParams = new URLSearchParams({
        from: originalTrip.from,
        to: originalTrip.to,
        passengers: '1'
    });

    window.location.href = `search.html?${searchParams.toString()}`;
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
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// عرض رسالة للمستخدم
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(messageDiv);
    
    // إزالة الرسالة تلقائياً بعد 5 ثوان
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 5000);
}

