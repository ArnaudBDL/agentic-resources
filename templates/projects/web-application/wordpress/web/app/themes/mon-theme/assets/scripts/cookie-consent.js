// Aucun pixel avant accord, refus aussi simple, memorise.
(function(){var b=document.querySelector('.cookie-consent');if(!b||localStorage.getItem('cookie-consent'))return;b.hidden=false;b.querySelectorAll('[data-consent]').forEach(function(x){x.addEventListener('click',function(){localStorage.setItem('cookie-consent',x.dataset.consent);b.hidden=true;});});})();
