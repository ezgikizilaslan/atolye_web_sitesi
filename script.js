
document.addEventListener("DOMContentLoaded", function() {
    

    const renkButonu = document.getElementById("renkButonu");
    
    renkButonu.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        

        if(document.body.classList.contains("dark-mode")) {
            renkButonu.textContent = "Modu Değiştir (Gündüz Modu)";
        } else {
            renkButonu.textContent = "Modu Değiştir (Gece Modu)";
        }
    });

    const form = document.getElementById("tekstilForm");
    
    form.addEventListener("submit", function(event) {
        event.preventDefault(); 
        
        const isim = document.getElementById("username").value;
        const eposta = document.getElementById("useremail").value;
        
     
        if(isim.trim() === "" || eposta.trim() === "") {
            alert("Lütfen gerekli alanları doldurunuz!");
        } else {
            alert("Hizmet talebiniz başarıyla alınmıştır. Sizinle en kısa sürede iletişime geçeceğiz.");
            form.reset(); 
        }
    });
});