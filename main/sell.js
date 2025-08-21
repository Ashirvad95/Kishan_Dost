// document.addEventListener('DOMContentLoaded', function() {
//     const buttons = document.querySelectorAll('.buttons button');
//     const sections = document.querySelectorAll('.content > div');

//     buttons.forEach(button => {
//         button.addEventListener('click', function() {
//             const targetId = this.id.replace('open-', '');
//             const targetSection = document.getElementById(targetId);

//             sections.forEach(section => {
//                 section.style.display = 'none';
//             });

//             if (targetSection.style.display === 'flex') {
//                 targetSection.style.display = 'none';
//             } else {
//                 targetSection.style.display = 'flex';
//             }
//         });
//     });
// });

document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.buttons button');
    const sections = document.querySelectorAll('.content > div');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.id.replace('open-', '');
            const targetSection = document.getElementById(targetId);

            if (targetSection.style.display === 'flex') {
                targetSection.style.display = 'none';
                this.textContent = this.textContent.replace('Close ', '');
            } else {
                sections.forEach(section => {
                    section.style.display = 'none';
                });

                buttons.forEach(btn => {
                    btn.textContent = btn.textContent.replace('Close ', '');
                });

                targetSection.style.display = 'flex';
                this.textContent = `Close ${this.textContent}`;
            }
        });
    });
});
