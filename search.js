// ملف JavaScript لصفحة البحث عن رحلة

// تحميل الصفحة وإعداد الوظائف
document.addEventListener('DOMContentLoaded', function() {
    setupSearchForm();
    loadSearchParams();
    setTodayDate();
});

// إعداد نموذج البحث
function setupSearchForm() {
    const fromInput = document.getElementById('search-from');
    const toInput = document.getElementById('search-to');

    if (fromInput) {
        setupAutocomplete(fromInput);
    }
    
    if (toInput) {
        setupAutocomplete(toInput);
    }
}

// تحميل معايير البحث من الرابط
function loadSearchParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    const from = urlParams.get('from');
    const to = urlParams.get('to');
    const date = urlParams.get('date');
    const passengers = urlParams.get('passengers');

    if (from) document.getElementById('search-from').value = from;
    if (to) document.getElementById('search-to').value = to;
    if (date) document.getElementById('search-date').value = date;
    if (passengers) document.getElementById('search-passengers').value = passengers;

    // إجراء البحث تلقائياً إذا كانت المعايير متوفرة
    if (from && to) {
        performTripSearch();
    }
}

// تعيين تاريخ اليوم كافتراضي
function setTodayDate() {
    const dateInput = document.getElementById('search-date');
    if (dateInput && !dateInput.value) {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        dateInput.value = formattedDate;
    }
}

// تنفيذ البحث عن الرحلات
function performTripSearch() {
    const from = document.getElementById('search-from').value.trim();
    const to = document.getElementById('search-to').value.trim();
    const date = document.getElementById('search-date').value;
    const passengers = parseInt(document.getElementById('search-passengers').value);
    const maxPrice = document.getElementById('search-max-price').value;
    const timeFilter = document.getElementById('search-time').value;

    // التحقق من المدخلات المطلوبة
    if (!from || !to) {
        showMessage('يرجى إدخال نقطة الانطلاق والوجهة', 'warning');
        return;
    }

    // البحث في الرحلات
    let results = trips.filter(trip => {
        // فلترة حسب المدن
        const fromMatch = trip.from.toLowerCase().includes(from.toLowerCase());
        const toMatch = trip.to.toLowerCase().includes(to.toLowerCase());
        
        if (!fromMatch || !toMatch) return false;

        // فلترة حسب التاريخ
        if (date && trip.date !== date) return false;

        // فلترة حسب عدد المقاعد المتاحة
        if (trip.availableSeats < passengers) return false;

        // فلترة حسب السعر الأقصى
        if (maxPrice && trip.price > parseInt(maxPrice)) return false;

        // فلترة حسب وقت المغادرة
        if (timeFilter) {
            const tripHour = parseInt(trip.time.split(':')[0]);
            switch (timeFilter) {
                case 'morning':
                    if (tripHour < 6 || tripHour >= 12) return false;
                    break;
                case 'afternoon':
                    if (tripHour < 12 || tripHour >= 18) return false;
                    break;
                case 'evening':
                    if (tripHour < 18 || tripHour >= 24) return false;
                    break;
                case 'night':
                    if (tripHour >= 6 && tripHour < 24) return false;
                    break;
            }
        }

        return true;
    });

    displaySearchResults(results);
}

// عرض نتائج البحث
function displaySearchResults(results) {
    const resultsContainer = document.getElementById('search-results');
    const resultsListContainer = document.getElementById('search-results-list');
    const noResultsContainer = document.getElementById('no-results');

    if (results.length === 0) {
        resultsContainer.classList.add('hidden');
        noResultsContainer.classList.remove('hidden');
        return;
    }

    noResultsContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');

    resultsListContainer.innerHTML = results.map(trip => `
        <div class="trip-card">
            <div class="trip-header">
                <div class="trip-route">
                    <h3>${trip.from} ← ${trip.to}</h3>
                    <p class="trip-date">🗓️ ${trip.date}</p>
                    <p class="trip-time">⏰ ${trip.time}</p>
                </div>
                <div class="trip-price">${trip.price} دينار</div>
            </div>
            
            <div class="trip-details">
                <div class="driver-info">
                    <div class="profile-avatar">${trip.driver.name.charAt(0)}</div>
                    <div>
                        <h4>${trip.driver.name}</h4>
                        <div class="rating">${trip.driver.rating}</div>
                    </div>
                </div>
                
                <div class="trip-info">
                    <p>🚗 ${trip.car.model} ${trip.car.color}</p>
                    <p>👥 ${trip.availableSeats} مقاعد متاحة</p>
                    ${trip.notes ? `<p>📝 ${trip.notes}</p>` : ''}
                </div>
            </div>
            
            <div class="trip-actions">
                <button class="btn btn-outline" onclick="showTripDetails(${trip.id})">التفاصيل</button>
                <button class="btn btn-primary" onclick="bookTrip(${trip.id})" 
                        ${trip.availableSeats <= 0 ? 'disabled' : ''}>
                    ${trip.availableSeats <= 0 ? 'مكتمل' : 'احجز الآن'}
                </button>
            </div>
        </div>
    `).join('');

    // التمرير إلى النتائج
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// عرض تفاصيل الرحلة
function showTripDetails(tripId) {
    const trip = trips.find(t => t.id === tripId);
    if (!trip) return;

    const modal = createModal('تفاصيل الرحلة', `
        <div class="trip-details-modal">
            <div class="trip-route-header">
                <h3>${trip.from} ← ${trip.to}</h3>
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
                    <strong>👥 المقاعد المتاحة:</strong> ${trip.availableSeats}
                </div>
                <div class="info-item">
                    <strong>🚗 السيارة:</strong> ${trip.car.model} ${trip.car.color}
                </div>
            </div>
            
            <div class="driver-details">
                <h4>معلومات السائق</h4>
                <div class="driver-info-detailed">
                    <div class="profile-avatar large">${trip.driver.name.charAt(0)}</div>
                    <div>
                        <h5>${trip.driver.name}</h5>
                        <div class="rating">${trip.driver.rating}</div>
                        <p class="text-muted">${trip.driver.phone}</p>
                    </div>
                </div>
            </div>
            
            ${trip.notes ? `
                <div class="trip-notes">
                    <h4>ملاحظات إضافية</h4>
                    <p>${trip.notes}</p>
                </div>
            ` : ''}
            
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="bookTrip(${trip.id}); closeModal()"
                        ${trip.availableSeats <= 0 ? 'disabled' : ''}>
                    ${trip.availableSeats <= 0 ? 'مكتمل' : 'احجز الآن'}
                </button>
                <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
            </div>
        </div>
    `);

    document.body.appendChild(modal);
}

// حجز رحلة
function bookTrip(tripId) {
    const trip = trips.find(t => t.id === tripId);
    if (!trip) return;

    if (trip.availableSeats <= 0) {
        showMessage('عذراً، لا توجد مقاعد متاحة في هذه الرحلة', 'error');
        return;
    }

    // إنشاء حجز جديد
    const newBooking = {
        id: bookings.length + 1,
        tripId: tripId,
        userId: 1, // المستخدم الحالي
        status: 'confirmed',
        seatsBooked: 1,
        totalPrice: trip.price,
        bookingDate: new Date().toISOString().split('T')[0]
    };

    // إضافة الحجز
    bookings.push(newBooking);
    
    // تقليل المقاعد المتاحة
    trip.availableSeats -= 1;

    showMessage('تم حجز الرحلة بنجاح! يمكنك مراجعة حجوزاتك من صفحة "حجوزاتي"', 'success');
    
    // إعادة تحديث النتائج
    performTripSearch();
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
    
    // إغلاق القوائم عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (e.target !== input) {
            closeAllLists();
        }
    });
}

