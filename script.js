function navigateTo(page) {
    switch(page) {
        case 'about':
            console.log('ניווט לעמוד אודות');
            // כאן תוכל להוסיף ניווט לעמוד אודות
            alert('עמוד אודות - יישום עתידי');
            break;
        case 'register':
            console.log('ניווט לאפליקציה');
            // פתיחת האפליקציה בחלון חדש
            window.open('https://www.appsheet.com/start/d435a10f-90d2-4926-a6ac-e3017b8fe79a', '_blank');
            break;
        case 'guide':
            console.log('ניווט לעמוד מדריך');
            // פתיחת המדריך בחלון חדש
            window.open('https://drive.google.com/file/d/1Ry8mQ_7P1XOcH8JxEx2hE4bG5fR9PWN7/view?usp=sharing', '_blank');
            break;
        default:
            console.log('עמוד לא ידוע');
    }
}

// הוספת אנימציה בעת טעינת העמוד
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');
    const buttons = document.querySelectorAll('.nav-btn');
    
    // אנימציה ללוגו
    setTimeout(() => {
        logo.style.opacity = '0';
        logo.style.transform = 'scale(0.8)';
        logo.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1)';
        }, 100);
    }, 100);
    
    // אנימציה לכפתורים
    buttons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(20px)';
        button.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, 600 + (index * 200));
    });
});
