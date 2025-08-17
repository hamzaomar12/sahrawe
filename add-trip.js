// ملف JavaScript لصفحة إضافة رحلة

// تحميل الصفحة وإعداد الوظائف
document.addEventListener('DOMContentLoaded', function() {
    setupAddTripForm();
    setMinDate();
});



// إعداد نموذج إضافة الرحلة
function setupAddTripForm() {
    const form = document.getElementById('add-trip-form');
    const fromInput = document.getElementById('trip-from');
    const toInput = document.getElementById('trip-to');

    // إعداد الإكمال التلقائي
    if (fromInput) {
        setupAutocomplete(fromInput);
    }
    
    if (toInput) {
        setupAutocomplete(toInput);
    }

    // إعداد معالج إرسال النموذج
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// تعيين الحد الأدنى للتاريخ (اليوم)
function setMinDate() {
    const dateInput = document.getElementById('trip-date');
    if (dateInput) {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        dateInput.min = formattedDate;
        dateInput.value = formattedDate;
    }
}

// معالجة إرسال النموذج
function handleFormSubmit(event) {
    event.preventDefault();
    
    // جمع بيانات النموذج
    const formData = {
        from: document.getElementById('trip-from').value.trim(),
        to: document.getElementById('trip-to').value.trim(),
        date: document.getElementById('trip-date').value,
        time: document.getElementById('trip-time').value,
        seats: parseInt(document.getElementById('trip-seats').value),
        price: parseInt(document.getElementById('trip-price').value),
        carModel: document.getElementById('car-model').value.trim(),
        carColor: document.getElementById('car-color').value.trim(),
        notes: document.getElementById('trip-notes').value.trim()
    };

    // التحقق من صحة البيانات
    if (!validateTripData(formData)) {
        return;
    }

    // إضافة الرحلة
    addNewTrip(formData);
}

// التحقق من صحة بيانات الرحلة
function validateTripData(data) {
    const errors = [];

    // التحقق من الحقول المطلوبة
    if (!data.from) errors.push('نقطة الانطلاق مطلوبة');
    if (!data.to) errors.push('الوجهة مطلوبة');
    if (!data.date) errors.push('التاريخ مطلوب');
    if (!data.time) errors.push('وقت المغادرة مطلوب');
    if (!data.seats) errors.push('عدد المقاعد مطلوب');
    if (!data.price) errors.push('سعر المقعد مطلوب');

    // التحقق من التاريخ
    if (data.date) {
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            errors.push('لا يمكن إضافة رحلة في تاريخ سابق');
        }
    }

    // التحقق من السعر
    if (data.price && (data.price < 1 || data.price > 1000)) {
        errors.push('السعر يجب أن يكون بين 1 و 1000 دينار');
    }

    // التحقق من عدم تطابق نقطة الانطلاق والوجهة
    if (data.from && data.to && data.from.toLowerCase() === data.to.toLowerCase()) {
        errors.push('نقطة الانطلاق والوجهة لا يمكن أن تكونا متطابقتين');
    }

    // عرض الأخطاء إن وجدت
    if (errors.length > 0) {
        showMessage(errors.join('<br>'), 'error');
        return false;
    }

    return true;
}

// إضافة رحلة جديدة
function addNewTrip(data) {
    // إنشاء رحلة جديدة
    const newTrip = {
        id: trips.length + 1,
        from: data.from,
        to: data.to,
        date: data.date,
        time: data.time,
        price: data.price,
        availableSeats: data.seats,
        totalSeats: data.seats,
        driver: {
            id: 1, // المستخدم الحالي
            name: 'محمد السالم',
            phone: '0501234567',
            rating: '★★★★☆'
        },
        car: {
            model: data.carModel || 'غير محدد',
            color: data.carColor || 'غير محدد'
        },
        notes: data.notes,
        status: 'active',
        createdAt: new Date().toISOString()
    };

    // إضافة الرحلة إلى القائمة
    trips.push(newTrip);

    // عرض رسالة نجاح
    showMessage('تم إضافة الرحلة بنجاح! ستظهر في نتائج البحث للمستخدمين الآخرين.', 'success');

    // إعادة تعيين النموذج
    document.getElementById('add-trip-form').reset();
    setMinDate();

    // عرض تفاصيل الرحلة المضافة
    setTimeout(() => {
        showTripConfirmation(newTrip);
    }, 1000);
}

// عرض تأكيد الرحلة المضافة
function showTripConfirmation(trip) {
    const modal = createModal('تم إضافة الرحلة بنجاح', `
        <div class="trip-confirmation">
            <div class="success-icon">✅</div>
            <h3>رحلتك جاهزة!</h3>
            
            <div class="trip-summary">
                <div class="trip-route-header">
                    <h4>${trip.from} ← ${trip.to}</h4>
                    <div class="trip-price-large">${trip.price} دينار</div>
                </div>
                
                <div class="trip-info-grid">
                    <div class="info-item">
                        <strong>📅 التاريخ:</strong> ${trip.date}
                    </div>
                    <div class="info-item">
                        <strong>⏰ الوقت:</strong> ${trip.time}
                    </div>
                    <div class="info-item">
                        <strong>👥 المقاعد:</strong> ${trip.availableSeats}
                    </div>
                    <div class="info-item">
                        <strong>🚗 السيارة:</strong> ${trip.car.model} ${trip.car.color}
                    </div>
                </div>
                
                ${trip.notes ? `
                    <div class="trip-notes">
                        <strong>📝 ملاحظات:</strong>
                        <p>${trip.notes}</p>
                    </div>
                ` : ''}
            </div>
            
            <div class="confirmation-actions">
                <p class="text-muted">ستتلقى إشعارات عند حجز المستخدمين لرحلتك</p>
                <div class="modal-actions">
                    <a href="index.html" class="btn btn-primary">العودة للرئيسية</a>
                    <button class="btn btn-secondary" onclick="addAnotherTrip()">إضافة رحلة أخرى</button>
                    <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
                </div>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// إضافة رحلة أخرى
function addAnotherTrip() {
    closeModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    
    // إغلاق  fetch القوائم عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (e.target !== input) {
            closeAllLists();
        }
    });
}

