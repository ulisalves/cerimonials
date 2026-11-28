
$(document).ready(() => {

  // POP-UP FALE CONOSCO

  const $contactModal = $("#contact-modal");
  const $contactForm = $("#contact-modal-form");
  let $lastContactTrigger = null;

  function openContactModal() {
    if (!$contactModal.length) return;

    $lastContactTrigger = $(document.activeElement);

    $contactModal.prop("hidden", false);
    $("body").addClass("contact-modal-open");

    $("#modal-name").trigger("focus");
  }

  function closeContactModal() {
    if (!$contactModal.length) return;

    $contactModal.prop("hidden", true);
    $("body").removeClass("contact-modal-open");

    if ($lastContactTrigger && $lastContactTrigger.length) {
      $lastContactTrigger.trigger("focus");
    }
  }

  $(".js-open-contact-modal").on("click", openContactModal);

  $(".contact-modal__close").on("click", closeContactModal);

  $(".contact-modal__overlay").on("click", closeContactModal);

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && !$contactModal.prop("hidden")) {
      closeContactModal();
    }
  });

  // ENVIO TEMPORARIAMENTE AGUARDANDO BACKEND

  $contactForm.on("submit", function (event) {
    event.preventDefault();

    $("#contact-modal-status").text(
      "O formulário está pronto. O envio será habilitado após a integração com o servidor."
    );
  });


  // MENU RESPONSIVO
  $(".navbar__menu-btn").on("click", function () {
    $(".navbar__links").toggleClass("active");

    $(this).find("i").toggleClass("fa-bars fa-times");
  });


  // CAROUSEL - SLICK
  const slickOptions = {
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 800,
    dots: false,
    arrows: true,
    infinite: true,
    pauseOnHover: true,

    prevArrow:
      '<button type="button" class="slick-prev slider__prev-arrow" aria-label="Slide anterior"></button>',

    nextArrow:
      '<button type="button" class="slick-next slider__next-arrow" aria-label="Próximo slide"></button>',
  };

  if ($(".slider").length && typeof $.fn.slick === "function") {
    $(".slider").slick(slickOptions);
  }


  // COUNTER UP
  const counterOptions = {
    delay: 10,
    time: 1000,
  };

  if (
    $(".counter__number").length &&
    typeof $.fn.counterUp === "function"
  ) {
    $(".counter__number").counterUp(counterOptions);
  }


  // NEWSLETTER
  $(".footer__form").on("submit", (event) => {
    event.preventDefault();

    const email = $("#email").val().trim();

    if (!email) {
      alert("Por favor, informe seu e-mail.");
      return;
    }

    const emailOptions = {
      Host: "smtp.yourisp.com",
      Username: "username",
      Password: "password",
      To: "contato@studion.com",
      From: email,
      Subject: "Inscrição na newsletter",
      Body: `Olá,

Eu gostaria de ser adicionado na newsletter do site.

Meu email é ${email}.

Obrigado!`,
    };

    Email.send(emailOptions)
      .then((message) => {
        alert(message);
      })
      .catch((error) => {
        console.error("Erro ao enviar newsletter:", error);
        alert("Não foi possível enviar sua inscrição. Tente novamente.");
      });

  });

});

  // CARROSSEL DE DEPOIMENTOS

  const $testimonialTrack = $(".testimonials-carousel__track");

  $(".testimonials-carousel__arrow--prev").on("click", function () {
    const cardWidth = $testimonialTrack
      .find(".testimonial-card")
      .first()
      .outerWidth(true);

    $testimonialTrack.stop().animate({
      scrollLeft: $testimonialTrack.scrollLeft() - cardWidth
    }, 350);
  });

  $(".testimonials-carousel__arrow--next").on("click", function () {
    const cardWidth = $testimonialTrack
      .find(".testimonial-card")
      .first()
      .outerWidth(true);

    $testimonialTrack.stop().animate({
      scrollLeft: $testimonialTrack.scrollLeft() + cardWidth
    }, 350);
  });
