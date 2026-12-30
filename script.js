
$(document).ready(function () {

    // Smooth scrolling
    $('a[href^="#"]').on('click', function (e) {

        const target = $(this).attr('href');

        if (target.length > 1 && $(target).length) {

            e.preventDefault();

            $('html, body').animate({
                scrollTop: $(target).offset().top - 75
            }, 700);

        }

        // Close mobile navbar after clicking
        $('.navbar-collapse').collapse('hide');

    });


    // Scroll effects
    function handleScroll() {

        const scrollPosition = $(window).scrollTop();

        // Back to top button
        if (scrollPosition > 300) {
            $('.back-to-top').addClass('show');
        } else {
            $('.back-to-top').removeClass('show');
        }

        // Navbar shadow
        if (scrollPosition > 50) {
            $('.custom-navbar').addClass('scrolled');
        } else {
            $('.custom-navbar').removeClass('scrolled');
        }

    }

    $(window).on('scroll', handleScroll);
    handleScroll();


    // Scroll reveal animation
    function revealElements() {

        $('.reveal').each(function () {

            const elementTop = $(this).offset().top;
            const windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elementTop + 50) {
                $(this).addClass('active');
            }

        });

    }

    $(window).on('scroll', revealElements);
    revealElements();


    // Dynamic footer year
    $('#year').text(new Date().getFullYear());

});
