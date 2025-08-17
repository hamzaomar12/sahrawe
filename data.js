
// تطبيق صحرواي - ملف البيانات الوهمية

// بيانات المستخدمين
const users = [
    {
        id: 1,
        name: "أحمد محمد السالم",
        phone: "0501234567",
        email: "ahmed@example.com",
        rating: 4.8,
        totalTrips: 45,
        joinDate: "2023-06-15",
        avatar: "أ"
    },
    {
        id: 2,
        name: "فاطمة العلي",
        phone: "0509876543",
        email: "fatima@example.com",
        rating: 4.9,
        totalTrips: 32,
        joinDate: "2023-08-20",
        avatar: "ف"
    },
    {
        id: 3,
        name: "محمد السالم",
        phone: "0555555555",
        email: "mohammed@example.com",
        rating: 4.2,
        totalTrips: 23,
        joinDate: "2024-01-10",
        avatar: "م"
    },
    {
        id: 4,
        name: "سارة أحمد",
        phone: "0512345678",
        email: "sara@example.com",
        rating: 4.7,
        totalTrips: 38,
        joinDate: "2023-09-05",
        avatar: "س"
    },
    {
        id: 5,
        name: "خالد العتيبي",
        phone: "0598765432",
        email: "khalid@example.com",
        rating: 4.5,
        totalTrips: 28,
        joinDate: "2023-11-12",
        avatar: "خ"
    }
];

// بيانات الرحلات
const trips = [
    {
        id: 1,
        driverId: 1,
        from: "الزرقاء",
        to: "الطفيلة",
        date: "2024-08-14",
        time: "08:00",
        availableSeats: 3,
        totalSeats: 4,
        pricePerSeat: 5,
        carModel: "كامري",
        carColor: "أبيض",
        notes: "رحلة مريحة وآمنة، توقف واحد للاستراحة",
        status: "متاحة",
        createdAt: "2024-08-13T10:30:00"
    },
    {
        id: 2,
        driverId: 2,
        from: "اربد",
        to: "العقبة ",
        date: "2024-08-14",
        time: "06:30",
        availableSeats: 2,
        totalSeats: 3,
        pricePerSeat: 12,
        carModel: "أكورد",
        carColor: "فضي",
        notes: "رحلة سريعة ومباشرة",
        status: "متاحة",
        createdAt: "2024-08-13T09:15:00"
    },
    {
        id: 3,
        driverId: 3,
        from: "المفرق",
        to: "الزرقاء",
        date: "2024-08-15",
        time: "14:00",
        availableSeats: 1,
        totalSeats: 4,
        pricePerSeat: 4,
        carModel: "كورولا",
        carColor: "أزرق",
        notes: "رحلة هادئة مع موسيقى خفيفة",
        status: "متاحة",
        createdAt: "2024-08-13T11:45:00"
    },
    {
        id: 4,
        driverId: 4,
        from: "معان",
        to: "عمان",
        date: "2024-08-14",
        time: "16:30",
        availableSeats: 2,
        totalSeats: 3,
        pricePerSeat: 7,
        carModel: "سوناتا",
        carColor: "أحمر",
        notes: "سيارة حديثة ومكيفة",
        status: "متاحة",
        createdAt: "2024-08-13T08:20:00"
    },
    {
        id: 5,
        driverId: 5,
        from: "اربد",
        to: "عمان",
        date: "2024-08-16",
        time: "09:00",
        availableSeats: 3,
        totalSeats: 4,
        pricePerSeat: 4,
        carModel: "لاندكروزر",
        carColor: "أسود",
        notes: "رحلة جبلية ممتعة مع مناظر خلابة",
        status: "متاحة",
        createdAt: "2024-08-13T12:00:00"
    },
    {
        id: 6,
        driverId: 1,
        from: "البلقاء",
        to: "اربد",
        date: "2024-08-17",
        time: "07:00",
        availableSeats: 2,
        totalSeats: 4,
        pricePerSeat: 5,
        carModel: "كامري",
        carColor: "أبيض",
        notes: "رحلة صباحية مبكرة لتجنب الحر",
        status: "متاحة",
        createdAt: "2024-08-13T13:30:00"
    }
];

// بيانات الحجوزات
const bookings = [
    {
        id: 1,
        tripId: 1,
        passengerId: 3,
        seatsBooked: 1,
        totalCost: 5,
        status: "مؤكدة",
        bookingDate: "2024-08-13T14:20:00",
        paymentStatus: "مدفوعة"
    },
    {
        id: 2,
        tripId: 2,
        passengerId: 3,
        seatsBooked: 1,
        totalCost: 12,
        status: "مؤكدة",
        bookingDate: "2024-08-13T15:10:00",
        paymentStatus: "مدفوعة"
    },
    {
        id: 3,
        tripId: 4,
        passengerId: 1,
        seatsBooked: 1,
        totalCost: 4,
        status: "في الانتظار",
        bookingDate: "2024-08-13T16:00:00",
        paymentStatus: "معلقة"
    }
];

// بيانات المدن السعودية
const saudiCities = [
    "السلط", "عجلون", "جرش ", "الزرقاء ", "المفرق", "اربد", 
    "العقبة", "معان", "الطفيلة", "الكرك ", "مادبا", "عمان ",
];

// دوال مساعدة للبيانات
function getUserById(id) {
    return users.find(user => user.id === id);
}

function getTripById(id) {
    return trips.find(trip => trip.id === id);
}

function getTripsByDriver(driverId) {
    return trips.filter(trip => trip.driverId === driverId);
}

function getBookingsByPassenger(passengerId) {
    return bookings.filter(booking => booking.passengerId === passengerId);
}

function getBookingsByTrip(tripId) {
    return bookings.filter(booking => booking.tripId === tripId);
}

// دالة البحث عن الرحلات
function searchTrips(searchCriteria) {
    let results = trips.filter(trip => {
        // فلترة حسب المدينة
        if (searchCriteria.from && !trip.from.includes(searchCriteria.from)) {
            return false;
        }
        if (searchCriteria.to && !trip.to.includes(searchCriteria.to)) {
            return false;
        }
        
        // فلترة حسب التاريخ
        if (searchCriteria.date && trip.date !== searchCriteria.date) {
            return false;
        }
        
        // فلترة حسب عدد المقاعد المطلوبة
        if (searchCriteria.passengers && trip.availableSeats < parseInt(searchCriteria.passengers)) {
            return false;
        }
        
        // فلترة حسب السعر الأقصى
        if (searchCriteria.maxPrice && trip.pricePerSeat > parseInt(searchCriteria.maxPrice)) {
            return false;
        }
        
        // فلترة حسب وقت المغادرة
        if (searchCriteria.timeOfDay) {
            const hour = parseInt(trip.time.split(':')[0]);
            switch (searchCriteria.timeOfDay) {
                case 'morning':
                    if (hour < 6 || hour >= 12) return false;
                    break;
                case 'afternoon':
                    if (hour < 12 || hour >= 18) return false;
                    break;
                case 'evening':
                    if (hour < 18 || hour >= 24) return false;
                    break;
                case 'night':
                    if (hour >= 6 && hour < 24) return false;
                    break;
            }
        }
        
        return trip.status === 'متاحة';
    });
    
    return results;
}

// دالة إضافة رحلة جديدة
function addTrip(tripData) {
    const newTrip = {
        id: trips.length + 1,
        driverId: tripData.driverId || 3, // المستخدم الحالي
        from: tripData.from,
        to: tripData.to,
        date: tripData.date,
        time: tripData.time,
        availableSeats: parseInt(tripData.seats),
        totalSeats: parseInt(tripData.seats),
        pricePerSeat: parseInt(tripData.price),
        carModel: tripData.carModel || '',
        carColor: tripData.carColor || '',
        notes: tripData.notes || '',
        status: 'متاحة',
        createdAt: new Date().toISOString()
    };
    
    trips.push(newTrip);
    return newTrip;
}

// دالة إضافة حجز جديد
function addBooking(bookingData) {
    const trip = getTripById(bookingData.tripId);
    if (!trip || trip.availableSeats < bookingData.seatsBooked) {
        return null;
    }
    
    const newBooking = {
        id: bookings.length + 1,
        tripId: bookingData.tripId,
        passengerId: bookingData.passengerId || 3, // المستخدم الحالي
        seatsBooked: parseInt(bookingData.seatsBooked),
        totalCost: trip.pricePerSeat * parseInt(bookingData.seatsBooked),
        status: 'في الانتظار',
        bookingDate: new Date().toISOString(),
        paymentStatus: 'معلقة'
    };
    
    // تحديث المقاعد المتاحة
    trip.availableSeats -= parseInt(bookingData.seatsBooked);
    
    bookings.push(newBooking);
    return newBooking;
}

// دالة تأكيد الحجز
function confirmBooking(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'مؤكدة';
        booking.paymentStatus = 'مدفوعة';
        return true;
    }
    return false;
}

// دالة إلغاء الحجز
function cancelBooking(bookingId) {
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex !== -1) {
        const booking = bookings[bookingIndex];
        const trip = getTripById(booking.tripId);
        
        // إرجاع المقاعد للرحلة
        if (trip) {
            trip.availableSeats += booking.seatsBooked;
        }
        
        // حذف الحجز
        bookings.splice(bookingIndex, 1);
        return true;
    }
    return false;
}

// دالة الحصول على الرحلات المميزة (أحدث الرحلات)
function getFeaturedTrips(limit = 4) {
    return trips
        .filter(trip => trip.status === 'متاحة')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, limit);
}

// دالة تنسيق التاريخ
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    return date.toLocaleDateString('ar-jd', options);
}

// دالة تنسيق الوقت
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'مساءً' : 'صباحاً';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
}

// دالة حساب المسافة التقريبية (وهمية)
function calculateDistance(from, to) {
    const distances = {
        'الزرقاء-الطفيلة': 200,
        'اربد-العقبة': 600,
        'المفرق-الزرقاء': 70,
        'معان-عمان': 330,
        'اربد-عمان ': 79,
        'عمان-العقبة': 500,
        'عجلون-الكرك': 200
    };
    
    const key1 = `${from}-${to}`;
    const key2 = `${to}-${from}`;
    
    return distances[key1] || distances[key2] || Math.floor(Math.random() * 500) + 100;
}

// دالة حساب مدة الرحلة التقريبية
function calculateDuration(from, to) {
    const distance = calculateDistance(from, to);
    const averageSpeed = 80; // كم/ساعة
    const hours = Math.ceil(distance / averageSpeed);
    
    if (hours === 1) {
        return 'ساعة واحدة';
    } else if (hours === 2) {
        return 'ساعتان';
    } else if (hours <= 10) {
        return `${hours} ساعات`;
    } else {
        return `${hours} ساعة`;
    }
}

