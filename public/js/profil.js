/* Halaman Profil: identitas pengguna dan logout */
(() => {
    const HS = window.HS;
    HS.setText('[data-user-name]', HS.userName);
    HS.setText('[data-user-email]', HS.userEmail);
    document.getElementById('logoutBtn').addEventListener('click', HS.logout);
})();
