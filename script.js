tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                bgLight: '#F6F9F9',
                oralys: {
                    DEFAULT: '#2A7B7C',
                    dark: '#1F5E5F',
                    light: '#EBF4F4',
                },
                sand: {
                    DEFAULT: '#C8A97E',
                    light: '#F7F2EA',
                },
                charcoal: '#2D3748',
                muted: '#718096',
            }
        }
    }
};

// ==========================================
// CONFIGURATION FACILE À MODIFIER
// ==========================================
// Remplacez cette URL par le lien réel de votre site de prise de rendez-vous
const BOOKING_URL = "";
const WHATSAPP_NUMBER = "212618851535";
const PHONE_DISPLAY = "0524464062";
const MAPS_URL = "https://maps.app.goo.gl/SbFeLPh5L9tSGcuU6";
const INSTAGRAM_URL = "https://www.instagram.com/centredentaireoralys?avpt=cjhtam1pYTdtaGJm";

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    document.getElementById('year').textContent = new Date().getFullYear();

    // Construction dynamique des liens WhatsApp
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Centre Dentaire Oralys, je souhaite avoir des informations.")}`;
    document.getElementById('quickWhatsapp').href = waUrl;
    document.getElementById('rowWhatsapp').href = waUrl;

    // Lien externe de réservation
    if (BOOKING_URL) {
        document.getElementById('externalBookingLink').href = BOOKING_URL;
    }
});

// Fonction de prévisualisation d'image locale dans les espaces réservés
function previewImage(input, previewId, placeholderId, overlayId) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById(previewId);
            const placeholder = document.getElementById(placeholderId);
            const overlay = document.getElementById(overlayId);

            img.src = e.target.result;
            img.classList.remove('hidden');
            placeholder.classList.add('hidden');
            if (overlay) overlay.classList.remove('hidden');

            showToast("Photo ajoutée en aperçu");
        }
        reader.readAsDataURL(input.files[0]);
    }
}

// Gestion de la modale de rendez-vous
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function handleExternalBooking(e) {
    if (!BOOKING_URL) {
        e.preventDefault();
        showToast("Configurez BOOKING_URL dans le code avec votre lien de réservation.");
    }
}

function submitQuickBooking(e) {
    e.preventDefault();
    const name = document.getElementById('patientName').value.trim();
    const reason = document.getElementById('bookingReason').value.trim() || "Consultation dentaire";
    const msg = `Bonjour Centre Dentaire Oralys,\nJe souhaite prendre un rendez-vous.\n• Nom : ${name}\n• Motif : ${reason}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    closeModal('bookingModal');
}

// Gestion de la modale QR Code
let qrGenerated = false;
function openQRModal() {
    const modal = document.getElementById('qrModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    if (!qrGenerated) {
        const container = document.getElementById('qrcodeContainer');
        container.innerHTML = "";
        new QRCode(container, {
            text: window.location.href,
            width: 180,
            height: 180,
            colorDark: "#2A7B7C",
            colorLight: "#FFFFFF",
            correctLevel: QRCode.CorrectLevel.H
        });
        qrGenerated = true;
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Fermer les modales en cliquant à l'extérieur
window.addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') closeModal('bookingModal');
    if (e.target.id === 'qrModal') closeModal('qrModal');
});

// Générer et télécharger un vrai fichier vCard (.vcf)
function downloadVCard() {
    const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:Centre Dentaire Oralys',
        'ORG:Centre Dentaire Oralys',
        'TITLE:Soins dentaires & Esthétique du sourire',
        `TEL;TYPE=WORK,VOICE:${PHONE_DISPLAY}`,
        `TEL;TYPE=CELL,WHATSAPP:+${WHATSAPP_NUMBER}`,
        `URL:${MAPS_URL}`,
        `NOTE:Instagram: @centredentaireoralys (${INSTAGRAM_URL})`,
        'END:VCARD'
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Centre_Dentaire_Oralys.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Fiche contact téléchargée !");
}

// Partager ou copier le lien de la carte
function shareCard() {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({
            title: 'Centre Dentaire Oralys',
            text: 'Carte de visite numérique du Centre Dentaire Oralys',
            url: url
        }).catch(() => copyText(url, "Lien de la carte copié !"));
    } else {
        copyText(url, "Lien de la carte copié !");
    }
}

// Copier dans le presse-papiers (compatible iFrame)
function copyText(text, message) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(message || "Copié !");
    } catch (err) {
        showToast("Impossible de copier");
    }
    document.body.removeChild(textArea);
}

// Notification Toast douce
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = msg;
    toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
    }, 2800);
}
