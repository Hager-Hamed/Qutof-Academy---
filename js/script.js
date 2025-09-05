// إضافة حقوق التطوير في الفوتر
document.addEventListener('DOMContentLoaded', function() {
    // التأكد من وجود عنصر footer-bottom
    const footerBottom = document.querySelector('.footer-bottom');
    
    if (footerBottom) {
        // التحقق مما إذا كانت جملة حقوق التطوير موجودة بالفعل
        let developerCredit = Array.from(footerBottom.querySelectorAll('p')).find(p => 
            p.textContent.includes('تم تطويره بواسطه محمد خاطر')
        );
        
        // إذا لم تكن موجودة، قم بإنشائها
        if (!developerCredit) {
            developerCredit = document.createElement('p');
            developerCredit.textContent = 'تم تطويره بواسطه محمد خاطر';
            footerBottom.appendChild(developerCredit);
        }
    }
});



