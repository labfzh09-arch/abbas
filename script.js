// عند تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة الأزرار
    initializeButtons();

    // التمرير السلس للروابط
    initializeSmoothScroll();

    // تهيئة نموذج إنشاء الملف الشخصي
    initializeProfileForm();

    // محاكاة إنشاء الملف الشخصي
    simulateProfileCreation();

    // محاكاة استعراض الملفات الشخصية
    simulateProfileExploration();
});

// تهيئة الأزرار
function initializeButtons() {
    // أزرار إضافة الحسابات
    const connectButtons = document.querySelectorAll('.connect-btn');
    connectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.parentElement.querySelector('h3').textContent;
            showNotification(`جاري إضافة حساب ${platform}...`, 'info');

            // محاكاة عملية الإضافة
            setTimeout(() => {
                showNotification(`تم إضافة حساب ${platform} بنجاح!`, 'success');

                // إدخال البطاقة في قسم الحسابات
                addAccountToProfile(platform);
            }, 2000);
        });
    });

    // أزرار إدارة الحسابات
    const manageButtons = document.querySelectorAll('.manage-btn');
    manageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.parentElement.parentElement.querySelector('h3').textContent;
            showNotification(`جاري فتح إدارة حساب ${platform}...`, 'info');
        });
    });

    // أزرار إزالة الحسابات
    const removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const accountItem = this.closest('.account-item');
            const platform = accountItem.querySelector('h3').textContent;

            if (confirm(`هل أنت متأكد من إزالة حساب ${platform}?`)) {
                accountItem.style.opacity = '0';
                accountItem.style.transform = 'translateX(20px)';

                setTimeout(() => {
                    accountItem.remove();
                    showNotification(`تم إزالة حساب ${platform}`, 'warning');

                    // تحديث الإحصائيات
                    updateProfileStats();
                }, 300);
            }
        });
    });

    // زر حفظ الملف الشخصي
    const submitButton = document.querySelector('.submit-profile');
    if (submitButton) {
        submitButton.addEventListener('click', function() {
            const name = document.getElementById('name').value;
            const bio = document.getElementById('bio').value;

            if (!name) {
                showNotification('الرجاء إدخال اسمك', 'error');
                return;
            }

            showNotification('جاري حفظ ملفك الشخصي...', 'info');

            // محاكاة عملية الحفظ
            setTimeout(() => {
                showNotification('تم حفظ ملفك الشخصي بنجاح!', 'success');

                // تحديث معلومات الملف الشخصي المعروض
                updateProfilePreview(name, bio);
            }, 2000);
        });
    }

    // بطاقات الملفات الشخصية
    const profileCards = document.querySelectorAll('.profile-card');
    profileCards.forEach(card => {
        card.addEventListener('click', function() {
            const profileName = this.querySelector('.profile-card-name').textContent;
            showNotification(`جاري عرض ملف ${profileName} الشخصي...`, 'info');
        });
    });
}

// إضافة حساب إلى الملف الشخصي
function addAccountToProfile(platform) {
    const accountsList = document.querySelector('.accounts-list');
    if (!accountsList) return;

    const platformIcons = {
        'فيسبوك': 'fab fa-facebook-f',
        'تويتر': 'fab fa-twitter',
        'انستغرام': 'fab fa-instagram',
        'لينكدإن': 'fab fa-linkedin-in',
        'يوتيوب': 'fab fa-youtube',
        'تيك توك': 'fab fa-tiktok'
    };

    const accountItem = document.createElement('div');
    accountItem.className = 'account-item';
    accountItem.style.opacity = '0';
    accountItem.innerHTML = `
        <div class="account-info">
            <i class="${platformIcons[platform] || 'fas fa-user'}"></i>
            <div>
                <h3>حساب ${platform}</h3>
                <p>${platform.toLowerCase()}.com/username</p>
            </div>
        </div>
        <div class="account-actions">
            <button class="manage-btn">إدارة</button>
            <button class="remove-btn">إزالة</button>
        </div>
    `;

    accountsList.appendChild(accountItem);

    // إظهار البطاقة بشكل متحرك
    setTimeout(() => {
        accountItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        accountItem.style.opacity = '1';
        accountItem.style.transform = 'translateX(0)';
    }, 10);

    // إضافة مستمعي الأحداث للأزرار الجديدة
    accountItem.querySelector('.manage-btn').addEventListener('click', function() {
        const platformName = this.parentElement.parentElement.querySelector('h3').textContent;
        showNotification(`جاري فتح إدارة حساب ${platformName}...`, 'info');
    });

    accountItem.querySelector('.remove-btn').addEventListener('click', function() {
        const platformName = this.parentElement.parentElement.querySelector('h3').textContent;

        if (confirm(`هل أنت متأكد من إزالة حساب ${platformName}?`)) {
            accountItem.style.opacity = '0';
            accountItem.style.transform = 'translateX(20px)';

            setTimeout(() => {
                accountItem.remove();
                showNotification(`تم إزالة حساب ${platformName}`, 'warning');

                // تحديث الإحصائيات
                updateProfileStats();
            }, 300);
        }
    });

    // تحديث الإحصائيات
    updateProfileStats();
}

// تهيئة نموذج إنشاء الملف الشخصي
function initializeProfileForm() {
    const nameInput = document.getElementById('name');
    const bioInput = document.getElementById('bio');
    const websiteInput = document.getElementById('website');

    // إضافة مستمعي الأحداث للحقول
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            // التحقق من طول الاسم
            if (this.value.length > 0 && this.value.length < 3) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }

    if (bioInput) {
        bioInput.addEventListener('input', function() {
            // التحقق من طول النبذة
            const charCount = this.value.length;
            if (charCount > 0 && charCount < 20) {
                this.style.borderColor = '#f39c12';
            } else if (charCount >= 20) {
                this.style.borderColor = '#2ecc71';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }

    if (websiteInput) {
        websiteInput.addEventListener('input', function() {
            // التحقق من صحة رابط الموقع
            const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
            if (this.value.length > 0 && !urlPattern.test(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
}

// تحديث معاينة الملف الشخصي
function updateProfilePreview(name, bio) {
    const profileName = document.querySelector('.profile-name h3');
    const profileBio = document.querySelector('.profile-bio p');
    const profileUsername = document.querySelector('.profile-name p');

    if (profileName) {
        profileName.textContent = name;
    }

    if (profileBio) {
        profileBio.textContent = bio || 'لم يتم إضافة نبذة شخصية بعد.';
    }

    if (profileUsername) {
        // إنشاء اسم مستخدم عشوائي
        const username = name.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 1000);
        profileUsername.textContent = '@' + username;
    }
}

// تحديث إحصائيات الملف الشخصي
function updateProfileStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length > 0) {
        // تحديث عدد الزوار
        const visitorsElement = statNumbers[0];
        const currentVisitors = parseInt(visitorsElement.textContent.replace(/,/g, ''));
        const newVisitors = currentVisitors + Math.floor(Math.random() * 10) + 1;
        visitorsElement.textContent = newVisitors.toLocaleString();

        // تحديث عدد المتابعين
        const followersElement = statNumbers[1];
        const currentFollowers = parseInt(followersElement.textContent.replace(/,/g, ''));
        const change = Math.floor(Math.random() * 5) - 2; // تغيير بين -2 و 2
        const newFollowers = Math.max(0, currentFollowers + change);
        followersElement.textContent = newFollowers.toLocaleString();

        // تحديث عدد المشاركات
        const sharesElement = statNumbers[2];
        const currentShares = parseInt(sharesElement.textContent.replace(/,/g, ''));
        const newShares = currentShares + Math.floor(Math.random() * 3);
        sharesElement.textContent = newShares.toLocaleString();
    }
}

// التمرير السلس للروابط
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// محاكاة إنشاء الملف الشخصي
function simulateProfileCreation() {
    // يمكن إضافة منطق أكثر تعقيداً هنا لإنشاء الملف الشخصي
    console.log('محاكاة إنشاء الملف الشخصي');
}

// محاكاة استعراض الملفات الشخصية
function simulateProfileExploration() {
    // يمكن إضافة منطق أكثر تعقيداً هنا لاستعراض الملفات الشخصية
    console.log('محاكاة استعراض الملفات الشخصية');

    // إنشاء بعض بطاقات الملفات الشخصية العشوائية للاستعراض
    const profilesGrid = document.querySelector('.profiles-grid');
    if (profilesGrid) {
        const profileNames = ['أحمد محمد', 'فاطمة علي', 'خالد عبدالله', 'نورا سالم'];
        const profileBios = [
            'مصمم جرافيك ومطور ويب، أحب إنشاء تجارب رقمية مميزة',
            'مدربة مهنية ومستشارة في تطوير الذات، أساعد الآخرين على تحقيق أهدافهم',
            'مطور تطبيقات جوال ومهندس برمجيات، شغوف بتقنية البلوك تشين',
            'كاتبة ومحررة محتوى، أكتب عن التكنولوجيا والابتكار والتنمية البشرية'
        ];

        const profilePlatforms = [
            ['فيسبوك', 'تويتر', 'انستغرام'],
            ['لينكدإن', 'انستغرام', 'يوتيوب'],
            ['تويتر', 'جيت هب', 'لينكدإن'],
            ['انستغرام', 'بينترست', 'تيك توك']
        ];

        const platformIcons = {
            'فيسبوك': 'fab fa-facebook-f',
            'تويتر': 'fab fa-twitter',
            'انستغرام': 'fab fa-instagram',
            'لينكدإن': 'fab fa-linkedin-in',
            'يوتيوب': 'fab fa-youtube',
            'تيك توك': 'fab fa-tiktok',
            'جيت هب': 'fab fa-github',
            'بينترست': 'fab fa-pinterest'
        };

        profileNames.forEach((name, index) => {
            const bio = profileBios[index];
            const platforms = profilePlatforms[index];

            const profileCard = document.createElement('div');
            profileCard.className = 'profile-card';
            profileCard.innerHTML = `
                <div class="profile-card-header">
                    <div class="profile-card-avatar">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div class="profile-card-name">${name}</div>
                    <div class="profile-card-username">@${name.replace(/\s+/g, '').toLowerCase()}</div>
                </div>
                <div class="profile-card-body">
                    <div class="profile-card-bio">${bio}</div>
                    <div class="profile-card-accounts">
                        ${platforms.map(platform => `
                            <div class="profile-card-account">
                                <i class="${platformIcons[platform]}"></i>
                                <span>${platform}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            profilesGrid.appendChild(profileCard);
        });
    }
}

// عرض الإشعارات
function showNotification(message, type = 'info') {
    // إزالة أي إشعارات موجودة
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // تحديد الأنواع
    const types = {
        'success': '#2ecc71',
        'warning': '#f39c12',
        'error': '#e74c3c',
        'info': '#3498db'
    };

    // تطبيق الأنماط
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: ${types[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        font-size: 16px;
        font-weight: 500;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    // إضافة الإشعار إلى الصفحة
    document.body.appendChild(notification);

    // إظهار الإشعار
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);

    // إخفاء الإشعار بعد 3 ثوانٍ
    setTimeout(() => {
        notification.style.opacity = '0';

        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}
