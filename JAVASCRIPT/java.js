console.log("JavaScript chargé avec succès !");

// COLONNE PROJETS
document.addEventListener("DOMContentLoaded", function () {
    const qualityBoxes = document.querySelectorAll('.quality-box');

    qualityBoxes.forEach(function (box) {
        box.addEventListener('mouseover', function () {
            box.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
            box.style.transform = 'scale(1.05)'; // Agrandir légèrement la boîte
            box.style.boxShadow = '0px 20px 40px rgba(0, 0, 0, 0.8)';
        });

        box.addEventListener('mouseout', function () {
            box.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            box.style.transform = 'scale(1)';
            box.style.boxShadow = '0px 10px 30px rgba(0, 0, 0, 0.5)';
        });
    });
});


// PREVISUALISATION
function togglePreview(show) {
    var cvPreviewContainer = document.querySelector(".cv-preview-container");
    var videoPreview = document.querySelector(".cv-preview");

    if (show) {
        cvPreviewContainer.style.display = "block";
        setTimeout(() => {
            cvPreviewContainer.style.opacity = "1";
        }, 10);
        videoPreview.play();
    } else {
        cvPreviewContainer.style.opacity = "0";
        setTimeout(() => {
            cvPreviewContainer.style.display = "none";
        }, 300);
        videoPreview.pause();
        videoPreview.currentTime = 0;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var cvButton = document.querySelector(".cv-button");
    var clickTimeout = null;

    cvButton.addEventListener("click", function (event) {
        event.preventDefault();

        if (clickTimeout !== null) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
            window.location.href = cvButton.getAttribute("href");
        } else {
            clickTimeout = setTimeout(() => {
                togglePreview(true);
                clickTimeout = null;
            }, 300);
        }
    });

    document.addEventListener("click", function (event) {
        var cvPreviewContainer = document.querySelector(".cv-preview-container");
        if (!cvButton.contains(event.target) && !cvPreviewContainer.contains(event.target)) {
            togglePreview(false);
        }
    });
});


// BOUTON MES PHOTOS
document.addEventListener("DOMContentLoaded", function () {
    const btnGold = document.querySelector(".btn-gold");
    const preview = btnGold?.nextElementSibling;

    if (!btnGold || !preview) return; // Sécurité

    let lastClickTime = 0; // Stocke le temps du dernier clic
    let isMobile = window.matchMedia("(max-width: 768px)").matches;

    function showPreview() {
        preview.style.display = "block";
        setTimeout(() => (preview.style.opacity = "1"), 10);
    }

    function hidePreview() {
        preview.style.opacity = "0";
        setTimeout(() => (preview.style.display = "none"), 300);
    }

    btnGold.addEventListener("click", function (event) {
        event.preventDefault(); // Empêche l'ouverture immédiate du lien

        const now = new Date().getTime();

        // Si l'aperçu est déjà affiché et qu'on clique une deuxième fois rapidement, on ouvre le lien
        if (preview.style.display === "block" && now - lastClickTime < 600) {
            window.location.href = btnGold.href;
            return;
        }

        // Sinon, on affiche la prévisualisation
        showPreview();
        lastClickTime = now;
    });

    // 🔹 Survol (uniquement sur ordinateur)
    if (!isMobile) {
        btnGold.addEventListener("mouseenter", showPreview);
        btnGold.addEventListener("mouseleave", hidePreview);
    }

    // 🔹 Clic en dehors pour fermer (uniquement sur mobile)
    if (isMobile) {
        document.addEventListener("click", function (event) {
            if (!preview.contains(event.target) && !btnGold.contains(event.target)) {
                hidePreview();
            }
        });
    }
});
