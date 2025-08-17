
// تطبيق صحرواي - ملف JavaScript الرئيسي

// متغيرات عامة
let currentUser = getUserById(3); // المستخدم الحالي (محمد السالم)
let currentPage = 'home';

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// دالة تهيئة التطبيق
function initializeApp() {
    // تعيين التاريخ الحالي في حقول التاريخ
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            input.value = today;
        }
        input.min = today; // منع اختيار تاريخ في الماضي
    });
    
    // تحميل الرحلات المميزة في الصفحة الرئيسية
    loadFeaturedTrips();
    
    // تحميل الحجوزات في صفحة الحجوزات
    loadBookings();
    
    // إضافة مستمعي الأحداث للنماذج
    setupEventListeners();
    
    // تحديث معلومات الملف الشخصي
    updateProfileInfo();
}

// دالة إعداد مستمعي الأحداث
function setupEventListeners() {
    // نموذج إضافة رحلة
    const addTripForm = document.getElementById('add-trip-form');
    if (addTripForm) {
        addTripForm.addEventListener('submit', handleAddTrip);
    }
    
    // نموذج الملف الشخصي
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
    
    // إضافة الإكمال التلقائي للمدن
    setupCityAutocomplete();
}

// دالة إعداد الإكمال التلقائي للمدن
function setupCityAutocomplete() {
    const cityInputs = document.querySelectorAll('input[placeholder*="نقطة الانطلاق"], input[placeholder*="الوجهة"]');
    
    cityInputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = this.value.toLowerCase();
            if (value.length > 0) {
                const suggestions = saudiCities.filter(city => 
                    city.toLowerCase().includes(value)
                ).slice(0, 5);
                
                showCitySuggestions(this, suggestions);
            } else {
                hideCitySuggestions(this);
            }
        });
        
        input.addEventListener('blur', function() {
            setTimeout(() => hideCitySuggestions(this), 200);
        });
    });
}

// دالة عرض اقتراحات المدن
function showCitySuggestions(input, suggestions) {
    hideCitySuggestions(input); // إزالة الاقتراحات السابقة
    
    if (suggestions.length === 0) return;
    
    const suggestionsList = document.createElement('div');
    suggestionsList.className = 'city-suggestions';
    suggestionsList.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid var(--medium-gray);
        border-top: none;
        border-radius: 0 0 var(--border-radius) var(--border-radius);
        box-shadow: var(--shadow-md);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    suggestions.forEach(city => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'city-suggestion-item';
        suggestionItem.textContent = city;
        suggestionItem.style.cssText = `
            padding: var(--spacing-sm) var(--spacing-md);
            cursor: pointer;
            border-bottom: 1px solid var(--light-gray);
        `;
        
        suggestionItem.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--light-gray)';
        });
        
        suggestionItem.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'white';
        });
        
        suggestionItem.addEventListener('click', function() {
            input.value = city;
            hideCitySuggestions(input);
        });
        
        suggestionsList.appendChild(suggestionItem);
    });
    
    input.parentElement.style.position = 'relative';
    input.parentElement.appendChild(suggestionsList);
}

// دالة إخفاء اقتراحات المدن
function hideCitySuggestions(input) {
    const existingSuggestions = input.parentElement.querySelector('.city-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
}

// دالة عرض الصفحات
function showPage(pageId) {
    // إخفاء جميع الصفحات
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
    
    // عرض الصفحة المطلوبة
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('fade-in');
    }
    
    // تحديث قائمة التنقل
    updateNavigation(pageId);
    
    // تحديث الصفحة الحالية
    currentPage = pageId;
    
    // تحميل محتوى الصفحة حسب الحاجة
    switch(pageId) {
        case 'home':
            loadFeaturedTrips();
            break;
        case 'bookings':
            loadBookings();
            break;
        case 'profile':
            updateProfileInfo();
            break;
    }
}

// دالة تحديث قائمة التنقل
function updateNavigation(activePageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // تحديد الرابط النشط
        if ((activePageId === 'home' && link.textContent.includes('الرئيسية')) ||
            (activePageId === 'search' && link.textContent.includes('البحث')) ||
            (activePageId === 'add-trip' && link.textContent.includes('إضافة')) ||
            (activePageId === 'profile' && link.textContent.includes('الملف')) ||
            (activePageId === 'bookings' && link.textContent.includes('حجوزاتي'))) {
            link.classList.add('active');
        }
    });
}

// دالة تحميل الرحلات المميزة
function loadFeaturedTrips() {
    const featuredTripsContainer = document.getElementById('featured-trips');
    if (!featuredTripsContainer) return;
    
    const featuredTrips = getFeaturedTrips(4);
    featuredTripsContainer.innerHTML = '';
    
    if (featuredTrips.length === 0) {
        featuredTripsContainer.innerHTML = '<p class="text-center text-muted">لا توجد رحلات متاحة حالياً</p>';
        return;
    }
    
    featuredTrips.forEach(trip => {
        const tripCard = createTripCard(trip);
        featuredTripsContainer.appendChild(tripCard);
    });
}

// دالة إنشاء بطاقة رحلة
function createTripCard(trip) {
    const driver = getUserById(trip.driverId);
    const distance = calculateDistance(trip.from, trip.to);
    const duration = calculateDuration(trip.from, trip.to);
    
    const card = document.createElement('div');
    card.className = 'card trip-card fade-in';
    
    card.innerHTML = `
        <div class="trip-header">
            <div class="trip-route">${trip.from} ← ${trip.to}</div>
            <div class="trip-price">${trip.pricePerSeat} دينار</div>
        </div>
        
        <div class="trip-details">
            <div class="trip-detail">
                <span>📅</span>
                <span>${formatDate(trip.date)}</span>
            </div>
            <div class="trip-detail">
                <span>🕐</span>
                <span>${formatTime(trip.time)}</span>
            </div>
            <div class="trip-detail">
                <span>👥</span>
                <span>${trip.availableSeats} مقاعد متاحة</span>
            </div>
            <div class="trip-detail">
                <span>🚗</span>
                <span>${trip.carModel} ${trip.carColor}</span>
            </div>
            <div class="trip-detail">
                <span>📏</span>
                <span>${distance} كم</span>
            </div>
            <div class="trip-detail">
                <span>⏱️</span>
                <span>${duration}</span>
            </div>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px; margin: 16px 0;">
            <div class="profile-avatar" style="width: 40px; height: 40px; font-size: 16px;">
                ${driver.avatar}
            </div>
            <div>
                <div style="font-weight: 600;">${driver.name}</div>
                <div class="rating">
                    <span class="star">${'★'.repeat(Math.floor(driver.rating))}${'☆'.repeat(5-Math.floor(driver.rating))}</span>
                    <span style="margin-right: 4px; font-size: 14px;">${driver.rating}</span>
                </div>
            </div>
        </div>
        
        ${trip.notes ? `<p style="color: var(--medium-gray); font-size: 14px; margin-bottom: 16px;">${trip.notes}</p>` : ''}
        
        <div style="display: flex; gap: 8px;">
            <button class="btn btn-primary" onclick="bookTrip(${trip.id})" style="flex: 1;">
                احجز الآن
            </button>
            <button class="btn btn-secondary" onclick="viewTripDetails(${trip.id})" style="flex: 1;">
                التفاصيل
            </button>
        </div>
    `;
    
    return card;
}

// دالة البحث السريع
function quickSearch() {
    const from = document.getElementById('quick-from').value;
    const to = document.getElementById('quick-to').value;
    const date = document.getElementById('quick-date').value;
    const passengers = document.getElementById('quick-passengers').value;
    
    if (!from || !to) {
        showAlert('يرجى إدخال نقطة الانطلاق والوجهة', 'warning');
        return;
    }
    
    // نقل البيانات إلى صفحة البحث
    document.getElementById('search-from').value = from;
    document.getElementById('search-to').value = to;
    document.getElementById('search-date').value = date;
    document.getElementById('search-passengers').value = passengers;
    
    // الانتقال إلى صفحة البحث وتنفيذ البحث
    showPage('search');
    performTripSearch();
}

// دالة البحث عن الرحلات
function performTripSearch() {
    const searchCriteria = {
        from: document.getElementById('search-from').value,
        to: document.getElementById('search-to').value,
        date: document.getElementById('search-date').value,
        passengers: document.getElementById('search-passengers').value,
        maxPrice: document.getElementById('search-max-price').value,
        timeOfDay: document.getElementById('search-time').value
    };
    
    if (!searchCriteria.from || !searchCriteria.to) {
        showAlert('يرجى إدخال نقطة الانطلاق والوجهة', 'warning');
        return;
    }
    
    const results = searchTrips(searchCriteria);
    displaySearchResults(results);
}

// دالة عرض نتائج البحث
function displaySearchResults(results) {
    const searchResults = document.getElementById('search-results');
    const searchResultsList = document.getElementById('search-results-list');
    
    searchResults.classList.remove('hidden');
    searchResultsList.innerHTML = '';
    
    if (results.length === 0) {
        searchResultsList.innerHTML = `
            <div class="card text-center">
                <h3>لم يتم العثور على رحلات</h3>
                <p class="text-muted">جرب تعديل معايير البحث أو البحث في تاريخ آخر</p>
                <button class="btn btn-primary" onclick="showPage('add-trip')">أضف رحلتك</button>
            </div>
        `;
        return;
    }
    
    results.forEach(trip => {
        const tripCard = createTripCard(trip);
        searchResultsList.appendChild(tripCard);
    });
}

// دالة معالجة إضافة رحلة
function handleAddTrip(event) {
    event.preventDefault();
    
    const tripData = {
        from: document.getElementById('trip-from').value,
        to: document.getElementById('trip-to').value,
        date: document.getElementById('trip-date').value,
        time: document.getElementById('trip-time').value,
        seats: document.getElementById('trip-seats').value,
        price: document.getElementById('trip-price').value,
        carModel: document.getElementById('car-model').value,
        carColor: document.getElementById('car-color').value,
        notes: document.getElementById('trip-notes').value,
        driverId: currentUser.id
    };
    
    // التحقق من صحة البيانات
    if (!tripData.from || !tripData.to || !tripData.date || !tripData.time || 
        !tripData.seats || !tripData.price) {
        showAlert('يرجى ملء جميع الحقول المطلوبة', 'warning');
        return;
    }
    
    // التحقق من أن التاريخ ليس في الماضي
    const tripDate = new Date(tripData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (tripDate < today) {
        showAlert('لا يمكن إضافة رحلة في تاريخ سابق', 'warning');
        return;
    }
    
    // إضافة الرحلة
    const newTrip = addTrip(tripData);
    
    if (newTrip) {
        showAlert('تم إضافة الرحلة بنجاح!', 'success');
        document.getElementById('add-trip-form').reset();
        
        // تحديث الرحلات المميزة
        loadFeaturedTrips();
        
        // الانتقال إلى الصفحة الرئيسية
        setTimeout(() => showPage('home'), 2000);
    } else {
        showAlert('حدث خطأ أثناء إضافة الرحلة', 'danger');
    }
}

// دالة حجز رحلة
function bookTrip(tripId) {
    const trip = getTripById(tripId);
    if (!trip) {
        showAlert('الرحلة غير موجودة', 'danger');
        return;
    }
    
    if (trip.availableSeats === 0) {
        showAlert('لا توجد مقاعد متاحة في هذه الرحلة', 'warning');
        return;
    }
    
    if (trip.driverId === currentUser.id) {
        showAlert('لا يمكنك حجز رحلتك الخاصة', 'warning');
        return;
    }
    
    // عرض نافذة تأكيد الحجز
    const seatsToBook = prompt(`كم مقعد تريد حجزه؟ (المتاح: ${trip.availableSeats})`);
    
    if (!seatsToBook || isNaN(seatsToBook) || seatsToBook < 1) {
        return;
    }
    
    const seatsNumber = parseInt(seatsToBook);
    
    if (seatsNumber > trip.availableSeats) {
        showAlert('عدد المقاعد المطلوبة أكبر من المتاح', 'warning');
        return;
    }
    
    const totalCost = trip.pricePerSeat * seatsNumber;
    const confirmBooking = confirm(`تأكيد الحجز:\n${seatsNumber} مقعد بتكلفة ${totalCost} دينار`);
    
    if (confirmBooking) {
        const bookingData = {
            tripId: tripId,
            seatsBooked: seatsNumber,
            passengerId: currentUser.id
        };
        
        const newBooking = addBooking(bookingData);
        
        if (newBooking) {
            showAlert('تم الحجز بنجاح! في انتظار تأكيد السائق', 'success');
            loadFeaturedTrips(); // تحديث الرحلات
            loadBookings(); // تحديث الحجوزات
        } else {
            showAlert('فشل في إنشاء الحجز', 'danger');
        }
    }
}

// دالة عرض تفاصيل الرحلة
function viewTripDetails(tripId) {
    const trip = getTripById(tripId);
    const driver = getUserById(trip.driverId);
    
    if (!trip) return;
    
    const distance = calculateDistance(trip.from, trip.to);
    const duration = calculateDuration(trip.from, trip.to);
    
    const detailsHtml = `
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">تفاصيل الرحلة</h2>
            </div>
            
            <div class="trip-header">
                <div class="trip-route">${trip.from} ← ${trip.to}</div>
                <div class="trip-price">${trip.pricePerSeat} دينار للمقعد</div>
            </div>
            
            <div class="grid grid-2" style="margin: 24px 0;">
                <div>
                    <h4 style="color: var(--primary-color); margin-bottom: 16px;">معلومات الرحلة</h4>
                    <div class="trip-details">
                        <div class="trip-detail">
                            <span>📅</span>
                            <span>${formatDate(trip.date)}</span>
                        </div>
                        <div class="trip-detail">
                            <span>🕐</span>
                            <span>${formatTime(trip.time)}</span>
                        </div>
                        <div class="trip-detail">
                            <span>👥</span>
                            <span>${trip.availableSeats} من ${trip.totalSeats} مقاعد متاحة</span>
                        </div>
                        <div class="trip-detail">
                            <span>🚗</span>
                            <span>${trip.carModel} ${trip.carColor}</span>
                        </div>
                        <div class="trip-detail">
                            <span>📏</span>
                            <span>${distance} كم تقريباً</span>
                        </div>
                        <div class="trip-detail">
                            <span>⏱️</span>
                            <span>${duration} تقريباً</span>
                        </div>
                    </div>
                </div>
                
                <div>
                    <h4 style="color: var(--primary-color); margin-bottom: 16px;">معلومات السائق</h4>
                    <div class="profile-header">
                        <div class="profile-avatar">${driver.avatar}</div>
                        <div class="profile-info">
                            <h3>${driver.name}</h3>
                            <div class="rating">
                                <span class="star">${'★'.repeat(Math.floor(driver.rating))}${'☆'.repeat(5-Math.floor(driver.rating))}</span>
                                <span>${driver.rating} من 5</span>
                            </div>
                            <p class="text-muted">${driver.totalTrips} رحلة مكتملة</p>
                        </div>
                    </div>
                </div>
            </div>
            
            ${trip.notes ? `
                <div style="margin: 24px 0;">
                    <h4 style="color: var(--primary-color); margin-bottom: 8px;">ملاحظات إضافية</h4>
                    <p style="background: var(--light-gray); padding: 16px; border-radius: var(--border-radius);">
                        ${trip.notes}
                    </p>
                </div>
            ` : ''}
            
            <div style="display: flex; gap: 16px; margin-top: 24px;">
                <button class="btn btn-primary" onclick="bookTrip(${trip.id})" style="flex: 1;">
                    احجز الآن
                </button>
                <button class="btn btn-secondary" onclick="closeModal()" style="flex: 1;">
                    إغلاق
                </button>
            </div>
        </div>
    `;
    
    showModal(detailsHtml);
}

// دالة عرض النافذة المنبثقة
function showModal(content) {
    // إنشاء الخلفية المعتمة
    const overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    
    // إنشاء النافذة
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: white;
        border-radius: var(--border-radius-lg);
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = content;
    overlay.appendChild(modal);
    
    // إضافة النافذة للصفحة
    document.body.appendChild(overlay);
    
    // إغلاق النافذة عند النقر على الخلفية
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeModal();
        }
    });
}

// دالة إغلاق النافذة المنبثقة
function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// دالة تحميل الحجوزات
function loadBookings() {
    const upcomingBookings = document.getElementById('upcoming-bookings');
    const pastBookings = document.getElementById('past-bookings');
    
    if (!upcomingBookings || !pastBookings) return;
    
    const userBookings = getBookingsByPassenger(currentUser.id);
    const today = new Date();
    
    const upcoming = [];
    const past = [];
    
    userBookings.forEach(booking => {
        const trip = getTripById(booking.tripId);
        if (trip) {
            const tripDate = new Date(trip.date);
            if (tripDate >= today) {
                upcoming.push({booking, trip});
            } else {
                past.push({booking, trip});
            }
        }
    });
    
    // عرض الحجوزات القادمة
    upcomingBookings.innerHTML = '';
    if (upcoming.length === 0) {
        upcomingBookings.innerHTML = '<p class="text-muted">لا توجد حجوزات قادمة</p>';
    } else {
        upcoming.forEach(({booking, trip}) => {
            const bookingCard = createBookingCard(booking, trip);
            upcomingBookings.appendChild(bookingCard);
        });
    }
    
    // عرض الحجوزات السابقة
    pastBookings.innerHTML = '';
    if (past.length === 0) {
        pastBookings.innerHTML = '<p class="text-muted">لا توجد رحلات سابقة</p>';
    } else {
        past.forEach(({booking, trip}) => {
            const bookingCard = createBookingCard(booking, trip, true);
            pastBookings.appendChild(bookingCard);
        });
    }
}

// دالة إنشاء بطاقة حجز
function createBookingCard(booking, trip, isPast = false) {
    const driver = getUserById(trip.driverId);
    
    const card = document.createElement('div');
    card.className = 'card';
    
    const statusClass = booking.status === 'مؤكدة' ? 'success' : 
                       booking.status === 'في الانتظار' ? 'warning' : 'danger';
    
    card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h4 style="color: var(--primary-color);">${trip.from} ← ${trip.to}</h4>
            <span class="alert alert-${statusClass}" style="margin: 0; padding: 4px 12px; font-size: 12px;">
                ${booking.status}
            </span>
        </div>
        
        <div class="trip-details">
            <div class="trip-detail">
                <span>📅</span>
                <span>${formatDate(trip.date)}</span>
            </div>
            <div class="trip-detail">
                <span>🕐</span>
                <span>${formatTime(trip.time)}</span>
            </div>
            <div class="trip-detail">
                <span>👥</span>
                <span>${booking.seatsBooked} مقعد</span>
            </div>
            <div class="trip-detail">
                <span>💰</span>
                <span>${booking.totalCost} دينار</span>
            </div>
            <div class="trip-detail">
                <span>👤</span>
                <span>${driver.name}</span>
            </div>
        </div>
        
        ${!isPast ? `
            <div style="display: flex; gap: 8px; margin-top: 16px;">
                ${booking.status === 'في الانتظار' ? `
                    <button class="btn btn-danger" onclick="cancelBookingConfirm(${booking.id})" style="flex: 1;">
                        إلغاء الحجز
                    </button>
                ` : ''}
                <button class="btn btn-secondary" onclick="viewTripDetails(${trip.id})" style="flex: 1;">
                    التفاصيل
                </button>
            </div>
        ` : ''}
    `;
    
    return card;
}

// دالة إلغاء الحجز
function cancelBookingConfirm(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    
    const trip = getTripById(booking.tripId);
    const confirmCancel = confirm(`هل أنت متأكد من إلغاء حجز رحلة ${trip.from} - ${trip.to}؟`);
    
    if (confirmCancel) {
        const success = cancelBooking(bookingId);
        if (success) {
            showAlert('تم إلغاء الحجز بنجاح', 'success');
            loadBookings();
            loadFeaturedTrips();
        } else {
            showAlert('فشل في إلغاء الحجز', 'danger');
        }
    }
}

// دالة معالجة تحديث الملف الشخصي
function handleProfileUpdate(event) {
    event.preventDefault();
    
    const newName = document.getElementById('profile-fullname').value;
    const newPhone = document.getElementById('profile-phone').value;
    const newEmail = document.getElementById('profile-email').value;
    
    // تحديث بيانات المستخدم
    currentUser.name = newName;
    currentUser.phone = newPhone;
    currentUser.email = newEmail;
    
    // تحديث البيانات في المصفوفة
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
    }
    
    showAlert('تم حفظ التغييرات بنجاح!', 'success');
    updateProfileInfo();
}

// دالة تحديث معلومات الملف الشخصي
function updateProfileInfo() {
    const profileName = document.getElementById('profile-name');
    const profileAvatar = document.getElementById('profile-avatar');
    
    if (profileName) {
        profileName.textContent = currentUser.name;
    }
    
    if (profileAvatar) {
        profileAvatar.textContent = currentUser.name.charAt(0);
    }
}

// دالة عرض الرسائل
function showAlert(message, type = 'info') {
    // إزالة الرسائل السابقة
    const existingAlerts = document.querySelectorAll('.alert-notification');
    existingAlerts.forEach(alert => alert.remove());
    
    // إنشاء الرسالة الجديدة
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-notification`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 2000;
        min-width: 300px;
        animation: slideIn 0.3s ease;
    `;
    alert.textContent = message;
    
    // إضافة الرسالة للصفحة
    document.body.appendChild(alert);
    
    // إزالة الرسالة تلقائياً بعد 5 ثوان
    setTimeout(() => {
        alert.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

// دوال مساعدة للتنقل
function goHome() {
    showPage('home');
}

function goToSearch() {
    showPage('search');
}

function goToAddTrip() {
    showPage('add-trip');
}

function goToProfile() {
    showPage('profile');
}

function goToBookings() {
    showPage('bookings');
}

// إضافة أنماط CSS إضافية للحركات
const additionalStyles = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .city-suggestion-item:hover {
        background-color: var(--light-gray) !important;
    }
`;

// إضافة الأنماط للصفحة
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

