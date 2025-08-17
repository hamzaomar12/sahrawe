// ملف JavaScript لصفحة الحجوزات

// تحميل الصفحة وإعداد الوظائف
document.addEventListener('DOMContentLoaded', function() {
    setupTabs();
    loadBookings();
});

// إعداد التبويبات
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showTab(tabName);
        });
    });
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
    const selectedTab = document.getElementById(`${tabName}-bookings`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // تفعيل الزر المحدد
    const selectedButton = document.querySelector(`[onclick="showTab('${tabName}')"]`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// تحميل الحجوزات
function loadBookings() {
    loadUpcomingBookings();
    loadPastBookings();
}

// تحميل الحجوزات القادمة
function loadUpcomingBookings() {
    const upcomingContainer = document.querySelector('#upcoming-bookings .bookings-list');
    const noUpcomingContainer = document.getElementById('no-upcoming-bookings');
    
    if (!upcomingContainer) return;

    // فلترة الحجوزات القادمة
    const upcomingBookings = bookings.filter(booking => {
        const trip = trips.find(t => t.id === booking.tripId);
        if (!trip) return false;
        
        const tripDate = new Date(trip.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return tripDate >= today && booking.status !== 'cancelled';
    });

    if (upcomingBookings.length === 0) {
        upcomingContainer.style.display = 'none';
        noUpcomingContainer.classList.remove('hidden');
        return;
    }

    upcomingContainer.style.display = 'block';
    noUpcomingContainer.classList.add('hidden');

    upcomingContainer.innerHTML = upcomingBookings.map(booking => {
        const trip = trips.find(t => t.id === booking.tripId);
        if (!trip) return '';

        return `
            <div class="booking-card ${booking.status}">
                <div class="booking-header">
                    <div class="booking-route">
                        <h3>${trip.from} ← ${trip.to}</h3>
                        <p class="booking-date">🗓️ ${formatDate(trip.date)}</p>
                        <p class="booking-time">⏰ ${trip.time}</p>
                    </div>
                    <div class="booking-status ${booking.status}">
                        ${getStatusText(booking.status)}
                    </div>
                </div>
                
                <div class="booking-details">
                    <div class="driver-info">
                        <div class="profile-avatar">${trip.driver.name.charAt(0)}</div>
                        <div>
                            <h4>${trip.driver.name}</h4>
                            <div class="rating">${trip.driver.rating}</div>
                        </div>
                    </div>
                    
                    <div class="booking-info">
                        <p>🚗 ${trip.car.model} ${trip.car.color}</p>
                        <p>💰 ${booking.totalPrice} دينار</p>
                        <p>👥 ${booking.seatsBooked} ${booking.seatsBooked === 1 ? 'مقعد محجوز' : 'مقاعد محجوزة'}</p>
                    </div>
                </div>
                
                <div class="booking-actions">
                    <button class="btn btn-outline" onclick="contactDriver('${trip.driver.id}')">تواصل مع السائق</button>
                    <button class="btn btn-danger" onclick="cancelBooking('${booking.id}')">إلغاء الحجز</button>
                </div>
            </div>
        `;
    }).join('');
}

// تحميل الرحلات السابقة
function loadPastBookings() {
    const pastContainer = document.querySelector('#past-bookings .bookings-list');
    const noPastContainer = document.getElementById('no-past-bookings');
    
    if (!pastContainer) return;

    // فلترة الحجوزات السابقة
    const pastBookings = bookings.filter(booking => {
        const trip = trips.find(t => t.id === booking.tripId);
        if (!trip) return false;
        
        const tripDate = new Date(trip.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return tripDate < today || booking.status === 'cancelled';
    });

    if (pastBookings.length === 0) {
        pastContainer.style.display = 'none';
        noPastContainer.classList.remove('hidden');
        return;
    }

    pastContainer.style.display = 'block';
    noPastContainer.classList.add('hidden');

    pastContainer.innerHTML = pastBookings.map(booking => {
        const trip = trips.find(t => t.id === booking.tripId);
        if (!trip) return '';

        return `
            <div class="booking-card ${booking.status}">
                <div class="booking-header">
                    <div class="booking-route">
                        <h3>${trip.from} ← ${trip.to}</h3>
                        <p class="booking-date">🗓️ ${formatDate(trip.date)}</p>
                        <p class="booking-time">⏰ ${trip.time}</p>
                    </div>
                    <div class="booking-status ${booking.status}">
                        ${getStatusText(booking.status)}
                    </div>
                </div>
                
                <div class="booking-details">
                    <div class="driver-info">
                        <div class="profile-avatar">${trip.driver.name.charAt(0)}</div>
                        <div>
                            <h4>${trip.driver.name}</h4>
                            <div class="rating">${trip.driver.rating}</div>
                        </div>
                    </div>
                    
                    <div class="booking-info">
                        <p>🚗 ${trip.car.model} ${trip.car.color}</p>
                        <p>💰 ${booking.totalPrice} دينار</p>
                        <p>👥 ${booking.seatsBooked} ${booking.seatsBooked === 1 ? 'مقعد' : 'مقاعد'}</p>
                    </div>
                </div>
                
                <div class="booking-actions">
                    ${booking.status === 'completed' ? `
                        <button class="btn btn-outline" onclick="rateTrip('${booking.id}')">قيم الرحلة</button>
                        <button class="btn btn-secondary" onclick="bookAgain('${trip.id}')">احجز مرة أخرى</button>
                    ` : `
                        <button class="btn btn-secondary" onclick="bookAgain('${trip.id}')">احجز رحلة مشابهة</button>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

// تنسيق التاريخ
function formatDate(dateString) {
    const date = new Date(dateString);
    const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                   'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${dayName}، ${day} ${month} ${year}`;
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statusTexts = {
        'confirmed': 'مؤكدة',
        'pending': 'في الانتظار',
        'completed': 'مكتملة',
        'cancelled': 'ملغية'
    };
    
    return statusTexts[status] || status;
}

// التواصل مع السائق
function contactDriver(driverId) {
    const driver = users.find(user => user.id == driverId);
    if (!driver) {
        showMessage('لم يتم العثور على معلومات السائق', 'error');
        return;
    }

    const modal = createModal('التواصل مع السائق', `
        <div class="contact-driver-modal">
            <div class="driver-info-detailed">
                <div class="profile-avatar large">${driver.name.charAt(0)}</div>
                <div>
                    <h4>${driver.name}</h4>
                    <div class="rating">${driver.rating || '★★★★☆'}</div>
                </div>
            </div>
            
            <div class="contact-options">
                <h5>خيارات التواصل:</h5>
                
                <div class="contact-option">
                    <span class="contact-icon">📞</span>
                    <div>
                        <strong>الاتصال الهاتفي</strong>
                        <p>${driver.phone}</p>
                        <a href="tel:${driver.phone}" class="btn btn-outline">اتصل الآن</a>
                    </div>
                </div>
                
                <div class="contact-option">
                    <span class="contact-icon">💬</span>
                    <div>
                        <strong>رسالة نصية</strong>
                        <p>إرسال رسالة نصية للسائق</p>
                        <a href="sms:${driver.phone}" class="btn btn-outline">أرسل رسالة</a>
                    </div>
                </div>
                
                <div class="contact-option">
                    <span class="contact-icon">📧</span>
                    <div>
                        <strong>البريد الإلكتروني</strong>
                        <p>${driver.email || 'غير متوفر'}</p>
                        ${driver.email ? `<a href="mailto:${driver.email}" class="btn btn-outline">أرسل إيميل</a>` : ''}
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

// إلغاء الحجز
function cancelBooking(bookingId) {
    const booking = bookings.find(b => b.id == bookingId);
    if (!booking) {
        showMessage('لم يتم العثور على الحجز', 'error');
        return;
    }

    const modal = createModal('إلغاء الحجز', `
        <div class="cancel-booking-modal">
            <div class="warning-icon">⚠️</div>
            <h4>هل أنت متأكد من إلغاء هذا الحجز؟</h4>
            <p class="text-muted">لن تتمكن من التراجع عن هذا الإجراء</p>
            
            <div class="cancellation-policy">
                <h5>سياسة الإلغاء:</h5>
                <ul>
                    <li>الإلغاء قبل 24 ساعة: استرداد كامل</li>
                    <li>الإلغاء قبل 12 ساعة: استرداد 50%</li>
                    <li>الإلغاء قبل أقل من 12 ساعة: لا يوجد استرداد</li>
                </ul>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-danger" onclick="confirmCancelBooking('${bookingId}')">نعم، إلغاء الحجز</button>
                <button class="btn btn-outline" onclick="closeModal()">تراجع</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// تأكيد إلغاء الحجز
function confirmCancelBooking(bookingId) {
    const booking = bookings.find(b => b.id == bookingId);
    if (!booking) return;

    // تحديث حالة الحجز
    booking.status = 'cancelled';

    // إعادة المقاعد للرحلة
    const trip = trips.find(t => t.id === booking.tripId);
    if (trip) {
        trip.availableSeats += booking.seatsBooked;
    }

    showMessage('تم إلغاء الحجز بنجاح', 'success');
    closeModal();
    
    // إعادة تحميل الحجوزات
    loadBookings();
}

// تقييم الرحلة
function rateTrip(bookingId) {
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
                <button class="btn btn-primary" onclick="submitRating('${bookingId}')">إرسال التقييم</button>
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
function submitRating(bookingId) {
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
    const trip = trips.find(t => t.id == tripId);
    if (!trip) {
        showMessage('لم يتم العثور على تفاصيل الرحلة', 'error');
        return;
    }

    // الانتقال إلى صفحة البحث مع معايير الرحلة الأصلية
    const searchParams = new URLSearchParams({
        from: trip.from,
        to: trip.to,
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

