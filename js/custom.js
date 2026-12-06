$(document).ready(function () {
    
    $('[data-toggle="tooltip"]').tooltip();
    
    // Rera Non-Rera Condition
    $("body").attr('id', 'on-rera'); // Or 'non-rera'
    $("body").removeClass('is-loading'); // Remove hiding class AFTER setting the ID
    
    // Intersection Observer for Scroll-driven micro-animations
    if ('IntersectionObserver' in window) {
        const revealSections = document.querySelectorAll('.reveal-section');
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealSections.forEach(section => {
            observer.observe(section);
        });
    } else {
        // Fallback for older browsers
        document.querySelectorAll('.reveal-section').forEach(section => {
            section.classList.add('revealed');
        });
    }
    
    const navLinks = $('#navbarNav a.nav-link[href^="#"]');
    const navSections = navLinks.map(function () {
        const section = $($(this).attr('href'));
        return section.length ? section[0] : null;
    });

    function setActiveNav(hash) {
        navLinks.removeClass('active');
        navLinks.filter('[href="' + hash + '"]').addClass('active');
    }

    function updateActiveNavOnScroll() {
        const offset = 90;
        const scrollPosition = $(window).scrollTop() + offset;
        let activeHash = '#home';

        navSections.each(function () {
            if ($(this).offset().top <= scrollPosition) {
                activeHash = '#' + this.id;
            }
        });

        setActiveNav(activeHash);
    }

    setActiveNav(window.location.hash || '#home');
    updateActiveNavOnScroll();

    $('#navbarNav a[href^="#"]').on('click', function (e) {
        e.preventDefault(); // Prevent default anchor behavior

        let target = $($(this).attr('href')); // Get the target element
        let offset = 50; // Offset height (e.g., height of fixed header)
        setActiveNav($(this).attr('href'));

        if (target.length) {
            $('html, body').animate(
                {
                    scrollTop: target.offset().top - offset
                },
                500 // Animation duration in ms
            );
        }

        if (window.innerWidth <= 990) {
            $('#navbarNav').collapse('hide');
        }
    });

    $(window).on('scroll', updateActiveNavOnScroll);

    $('.other-projects-prev, .other-projects-next').on('click', function () {
        const track = $('.other-projects-track')[0];
        if (!track) return;

        const direction = $(this).hasClass('other-projects-next') ? 1 : -1;
        const scrollAmount = track.clientWidth * 0.75;
        track.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    });

    // Location Advantage scroll
    $('#exTab1 > a[href^="#"]').on('click', function (e) {
        e.preventDefault(); // Prevent default anchor behavior

        let target = $($(this).attr('href')); // Get the target element
        let offset = 50; // Offset height (e.g., height of fixed header)

        if (target.length) {
            $('html, body').animate(
                {
                    scrollTop: target.offset().top - offset
                },
                500 // Animation duration in ms
            );
        }
    });

    // Form name submission code
    $(".custom-btn, .data-id-btn").click(function () {
        var myBookId = $(this).data('id');
        $(".form_name").val(myBookId);
    });

    // Toggle disclaimer content
    $(".moredisclaimerBtn").click(function () {
        if ($(this).html().includes('Read more')) {
            $(this).html('Read less <i class="fa fa-chevron-up"></i>');
        } else {
            $(this).html('Read more <i class="fa fa-chevron-down"></i>');
        }
        $(".moredisclaimerText[data-hit=more" + $(this).data('target') + "]").slideToggle(500);
    });
    
    // Toggle overview content
    $(".moreBtn").click(function () {
        var button = $(this);
        var target = button.data('target');
        var isReadMore = button.html().includes('Read more');
        var newHtml = isReadMore ? 'Read less <i class="fa fa-chevron-up"></i>' : 'Read more <i class="fa fa-chevron-down"></i>';
        button.html(newHtml);
        $(".moreText[data-hit=more" + target + "]").slideToggle(500);
    });

    // Modal content update
    $('#enquire-modal').on('show.bs.modal', function (event) {
        var button = $(event.relatedTarget);
        if (button.length) {
            var recipient = button.data('bs-whatever');
            var modal = $(this);
            modal.find('.modal-title').text(recipient);
            modal.find('input[name="recipient"]').val(recipient);
        }
    });

    // Slide to Submit / Slide to Download Button Logic
    $(".slide-submit button").draggable({
        cancel: false,
        containment: "parent",
        axis: "x",
        drag: function(event, ui) {
            var maxDrag = $(this).parent().width() - $(this).outerWidth() - 8;
            if (ui.position.left < 0) {
                ui.position.left = 0;
            }
            if (ui.position.left > maxDrag) {
                ui.position.left = maxDrag;
            }
            var pct = ui.position.left / maxDrag;
            $(this).parent().find('.slide-submit-text').css('opacity', 1 - pct);
        },
        stop: function() {
            var maxDrag = $(this).parent().width() - $(this).outerWidth() - 8;
            if ($(this).position().left >= maxDrag - 5) {
                $(this).css({left: maxDrag});
                
                var parent = $(this).parent();
                var recipient = parent.attr('data-bs-whatever') || 'Download Brochure';
                var myBookId = parent.attr('data-id') || 'Download Brochure';
                
                // Track lead details
                $(".form_name").val(myBookId);
                $("#form_name_modal").val(recipient);
                $("#enquire-modal .modal-title").text(recipient);
                
                // Open modal programmatically
                var modalEl = document.getElementById('enquire-modal');
                if (modalEl) {
                    var modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
                    modalInstance.show();
                }
                
                // Animate back to start state
                setTimeout(() => {
                    $(this).animate({left: 0}, 400);
                    $(this).parent().find('.slide-submit-text').animate({opacity: 1}, 400);
                }, 1000);
            } else {
                // Snap back
                $(this).animate({left: 0}, 300);
                $(this).parent().find('.slide-submit-text').animate({opacity: 1}, 300);
            }
        }
    });

    // Floor plan tab toggle / filter logic
    $('.floor-tab-btn').on('click', function() {
        const target = $(this).data('target');
        $('.floor-tab-btn').removeClass('active');
        $(this).addClass('active');
        if (target === 'all-plans') {
            $('.floor-plan-item').fadeIn(250);
        } else {
            $('.floor-plan-item').hide();
            $('.floor-plan-item[data-category="' + target + '"]').fadeIn(250);
        }
    });

});

// Form submit handler
function submitForm(event, formName) {
    event.preventDefault(); // Prevent default form submission
    console.log("--- submitForm called for:", formName, "---"); // DEBUG

    // Get Form and Price
    const formElement = document.forms[formName];
    if (!formElement) {
        console.error("CRITICAL: Form element not found for name:", formName); // DEBUG
        return;
    }
    var price = $(".price-sub-text").text().trim();

    // URL Handling
    var currentUrl = window.location.href;
    var questionMarkIndex = currentUrl.indexOf('?');
    var secondQuestionMarkIndex = currentUrl.indexOf('?', questionMarkIndex + 1);

    if (secondQuestionMarkIndex !== -1) {
        currentUrl = currentUrl.substring(0, secondQuestionMarkIndex) + '&' + currentUrl.substring(secondQuestionMarkIndex + 1);
    }
    
    var hashIndex = currentUrl.indexOf('#');
    if (hashIndex !== -1) {
        var fragment = currentUrl.substring(hashIndex + 1);
        currentUrl = currentUrl.substring(0, hashIndex) + '&' + fragment;
    }

    // Clear Previous Errors & Styles
    const errorMessages = formElement.querySelectorAll('.error');
    errorMessages.forEach(function(error) {
        error.style.display = 'none';
    });
    const inputs = formElement.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.classList.remove('is-invalid', 'is-valid');
    });

    // Validation Logic
    let isValid = true;
    const formData = new FormData(formElement);

    const nameInput = formElement.querySelector('[name="name"]');
    const mobileInput = formElement.querySelector('[name="mobile"]');

    // Validate Name
    if (nameInput && nameInput.required) {
        const nameValue = nameInput.value.trim();
        const nameErrorSpan = nameInput.closest('.forms-input-fields')?.querySelector('.error') || nameInput.parentNode.querySelector('.error');

        if (nameValue === '') {
            isValid = false;
            if (nameErrorSpan) {
                nameErrorSpan.textContent = 'Name field is required.';
                nameErrorSpan.style.display = 'inline';
            }
            nameInput.classList.add('is-invalid');
        } else {
            nameInput.classList.add('is-valid');
        }
    }

    // Validate Mobile
    if (mobileInput && mobileInput.required) {
        const mobileValue = mobileInput.value.trim();
        const mobileErrorSpan = mobileInput.closest('.forms-input-fields')?.querySelector('.error') || mobileInput.parentNode.querySelector('.error');

        if (mobileValue === '') {
            isValid = false;
            if (mobileErrorSpan) {
                mobileErrorSpan.textContent = 'Mobile field is required.';
                mobileErrorSpan.style.display = 'inline';
            }
            mobileInput.classList.add('is-invalid');
        } else {
            mobileInput.classList.add('is-valid');
        }
    }

    // Stop Submission If Invalid
    if (!isValid) {
        const firstInvalid = formElement.querySelector('.is-invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
        return;
    }

    // Prepare Data for Submission
    // Determine Form Name reliably
    let formnameValue = (formData.get('form_name') || '').trim();
    if (!formnameValue || formnameValue === '') {
        if (formName.includes('sidemodal') || formName.includes('Pre-Register') || formName.includes('side')) {
            formnameValue = 'Pre-Register Form';
        } else if (formName.includes('schedule') || formName.includes('site')) {
            formnameValue = 'Site Visit Form';
        } else if (formName.includes('modal') || formName.includes('popup')) {
            formnameValue = 'Enquiry Modal Form';
        } else {
            formnameValue = 'Enquiry Form';
        }
    }

    var form_data = {
        name: formData.get('name') ? formData.get('name').trim() : '',
        email: formData.get('email') ? formData.get('email').trim() : '',
        mobile: formData.get('mobile') ? formData.get('mobile').trim() : '',
        iso_code: formData.get('iso_code') ? formData.get('iso_code').trim() : 'in',
        mobileExt: formData.get('mobileExt') ? formData.get('mobileExt').trim() : '+91',
        form_name: formnameValue,
        website_url: window.location.href,
        price: price,
        currentUrl: currentUrl
    };

    // Disable Submit Button
    const submitButton = formElement.querySelector('button[type="submit"], button.preRegisterBtn, button.data-id-btn[onclick*="submitForm"]');
    let originalButtonText = '';
    if (submitButton) {
        const span = submitButton.querySelector('span');
        if (span) {
            originalButtonText = span.textContent;
            span.textContent = 'Submitting...';
        } else {
            originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Submitting...';
        }
        submitButton.disabled = true;
    }

    // AJAX Request
    console.log("Sending AJAX request to sendlead.php with data:", form_data); // DEBUG
    $.ajax({
        type: 'POST',
        url: 'sendlead.php',
        data: form_data,
        success: function(response) {
            console.log("AJAX Success Response:", response); // DEBUG
            formElement.reset();
            inputs.forEach(input => {
                input.classList.remove('is-invalid', 'is-valid');
            });
            errorMessages.forEach(error => error.style.display = 'none');

            if (formName === 'modal-form' || formName === 'main-popup') {
                 const modalElement = document.getElementById('enquire-modal');
                 if (modalElement) {
                     try {
                        const modalInstance = bootstrap.Modal.getInstance(modalElement);
                        if (modalInstance) { modalInstance.hide(); }
                        else { $(modalElement).modal('hide'); }
                     } catch (e) {
                        console.error("Error hiding modal:", e);
                        $(modalElement).modal('hide');
                     }
                 }
            }

            sessionStorage.setItem('leadSubmitted', 'true');
            alert('Thank You! Our Team Will Contact You Soon.');
        },
        error: function(xhr, status, error) {
            console.error('AJAX Error:', status, error, xhr.responseText); // DEBUG
            alert('An error occurred while submitting the form. Please try again later.');
        },
        complete: function() {
            if (submitButton) {
                submitButton.disabled = false;
                const span = submitButton.querySelector('span');
                if (span) {
                    span.textContent = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }
        }
    });
}

// Sitelink routing helper
(function () {
    let utmParams = "";
    const currentUrl = new URL(window.location.href);

    if (currentUrl.search.length) {
        utmParams = currentUrl.search;
    }

    if (!utmParams && currentUrl.hash.includes("?")) {
        utmParams = "?" + currentUrl.hash.split("?")[1];
    }

    document.querySelectorAll('#navbarNav a.nav-link[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const anchor = this.getAttribute("href").split("?")[0];
            const newUrl = `${currentUrl.origin}${currentUrl.pathname}${anchor}${utmParams}`;
            history.pushState(null, '', newUrl);
            const target = document.querySelector(anchor);
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });
})();

// Auto-Popup Form Modal (Strictly 2 times: 1st at 15s, 2nd at 30s) + Chatbot after first close
$(document).ready(function () {
    // Clear any stale test keys from browser storage so testing works cleanly
    try {
        sessionStorage.removeItem('leadPopupShownCount');
    } catch (e) {}

    var maxPopups = 2;
    var popupCount = 0; // Starts fresh on every page visit
    var pendingSecondPopup = false;
    var hasAutoOpenedChat = false;

    window.openLeadModal = function () {
        try {
            if (popupCount >= maxPopups) return false;

            // If modal is currently open, wait
            if ($('#enquire-modal').hasClass('show') || $('#enquire-modal').is(':visible')) {
                return false;
            }

            var modalEl = document.getElementById('enquire-modal');
            if (modalEl) {
                // If chatbot is currently open, fade it out so modal is front and center
                if ($('#realestateChat').is(':visible')) {
                    $('#realestateChat').fadeOut(200);
                }

                popupCount++;

                // Ensure modal title is set
                $('#enquire-modal .modal-title').text('Enquire Now');

                if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
                    var modalInstance = bootstrap.Modal.getOrCreateInstance ? bootstrap.Modal.getOrCreateInstance(modalEl) : new bootstrap.Modal(modalEl);
                    modalInstance.show();
                } else if (typeof $ !== 'undefined' && $.fn.modal) {
                    $('#enquire-modal').modal('show');
                }
                return true;
            }
        } catch (e) {
            console.log("Auto popup modal error:", e);
        }
        return false;
    };

    // 1st Popup: exactly after 15 seconds (15000 ms)
    setTimeout(function () {
        window.openLeadModal();
    }, 15000);

    // 2nd Popup: exactly after 30 seconds (30000 ms)
    setTimeout(function () {
        var shown = window.openLeadModal();
        // If 1st modal was still open at 30s, queue 2nd popup when user closes it
        if (!shown && popupCount < maxPopups) {
            pendingSecondPopup = true;
        }
    }, 30000);

    // Modal Close Handler: Trigger chatbot on first form close, or 2nd popup if pending
    $('#enquire-modal').on('hidden.bs.modal', function () {
        // If 1st modal was open past 30s mark, trigger queued 2nd popup
        if (pendingSecondPopup && popupCount < maxPopups) {
            pendingSecondPopup = false;
            setTimeout(function () {
                window.openLeadModal();
            }, 1000);
            return;
        }

        // Open chatbot automatically after the FIRST form modal is closed
        if (!hasAutoOpenedChat && popupCount === 1) {
            hasAutoOpenedChat = true;
            setTimeout(function () {
                if (!$('#enquire-modal').hasClass('show') && !$('#realestateChat').is(':visible')) {
                    if (typeof openChat === 'function') {
                        openChat();
                    } else if ($('#chatToggleBtn').length) {
                        $('#chatToggleBtn').click();
                    }
                }
            }, 800);
        }
    });
});

