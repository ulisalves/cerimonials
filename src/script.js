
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

// ENVIO DO FORMULÁRIO FALE CONOSCO
$contactForm.on("submit", async function (event) {
  event.preventDefault();

  const $status = $("#contact-modal-status");
  const $submitButton = $contactForm.find(".contact-modal__submit");

  const formData = {
    name: $("#modal-name").val().trim(),
    phone: $("#modal-phone").val().trim(),
    email: $("#modal-email").val().trim(),
    message: $("#modal-message").val().trim()
  };

  $submitButton.prop("disabled", true);
  $status.text("Enviando mensagem...");

  try {
    const response = await fetch(
      "https://s3fqc0snxj7701b1.4rx.lambda-web.sa-east-1.on.aws/fale-conosco",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Não foi possível enviar a mensagem.");
    }

    $status.text("Mensagem enviada com sucesso!");
    $contactForm[0].reset();

  } catch (error) {
    console.error("Erro ao enviar formulário:", error);

    $status.text(
      "Não foi possível enviar sua mensagem. Tente novamente."
    );

  } finally {
    $submitButton.prop("disabled", false);
  }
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
  $("#newsletter-form").on("submit", async function (event) {
    event.preventDefault();

    const $form = $(this);
    const $button = $form.find('button[type="submit"]');
    const email = $("#email").val().trim();

    if (!email) {
      alert("Por favor, informe seu e-mail.");
      return;
    }

    const originalButtonHtml = $button.html();

    $button.prop("disabled", true);
    $button.html('<i class="fas fa-spinner fa-spin"></i>');

    try {
      const response = await fetch(
        "https://s3fqc0snxj7701b1.4rx.lambda-web.sa-east-1.on.aws/newsletter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Falha no envio.");
      }

      alert("Obrigado! Sua inscrição foi enviada com sucesso.");
      $form[0].reset();

    } catch (error) {
      console.error("Erro ao enviar newsletter:", error);

      alert(
        "Não foi possível enviar sua inscrição. Tente novamente."
      );

    } finally {
      $button.prop("disabled", false);
      $button.html(originalButtonHtml);
    }
  });

    // SOLICITAÇÃO DE ORÇAMENTO
  $("#budget-form").on("submit", async function (event) {
    event.preventDefault();

    const $form = $(this);
    const $button = $form.find('button[type="submit"]');
    const originalButtonHtml = $button.html();

    const formData = {
      name: $("#name").val().trim(),
      email: $("#email").val().trim(),
      phone: $("#phone").val().trim(),
      eventType: $("#event-type").val(),
      eventDate: $("#event-date").val(),
      message: $("#message").val().trim()
    };

    $button.prop("disabled", true);
    $button.text("Enviando solicitação...");

    try {
      const response = await fetch(
        "https://s3fqc0snxj7701b1.4rx.lambda-web.sa-east-1.on.aws/cotacao",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Falha ao enviar orçamento.");
      }

      alert("Sua solicitação de orçamento foi enviada com sucesso!");
      $form[0].reset();

    } catch (error) {
      console.error("Erro ao solicitar orçamento:", error);

      alert(
        "Não foi possível enviar sua solicitação. Tente novamente."
      );

    } finally {
      $button.prop("disabled", false);
      $button.html(originalButtonHtml);
    }
  });

    // POP-UP ENVIAR DEPOIMENTO

  const $testimonialModal = $("#testimonial-modal");
  const $testimonialForm = $("#testimonial-modal-form");
  let $lastTestimonialTrigger = null;

  function openTestimonialModal() {
    if (!$testimonialModal.length) return;

    $lastTestimonialTrigger = $(document.activeElement);

    $testimonialModal.prop("hidden", false);
    $("body").addClass("testimonial-modal-open");

    $("#testimonial-name").trigger("focus");
  }

  function closeTestimonialModal() {
    if (!$testimonialModal.length) return;

    $testimonialModal.prop("hidden", true);
    $("body").removeClass("testimonial-modal-open");

    if ($lastTestimonialTrigger && $lastTestimonialTrigger.length) {
      $lastTestimonialTrigger.trigger("focus");
    }
  }

  $(".js-open-testimonial-modal").on("click", openTestimonialModal);

  $(".testimonial-modal__close").on("click", closeTestimonialModal);

  $(".testimonial-modal__overlay").on("click", closeTestimonialModal);

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && !$testimonialModal.prop("hidden")) {
      closeTestimonialModal();
    }
  });

    // ENVIO DO FORMULÁRIO DE DEPOIMENTO

  $testimonialForm.on("submit", async function (event) {
    event.preventDefault();

    const $status = $("#testimonial-modal-status");
    const $submitButton = $testimonialForm.find('button[type="submit"]');

    const formData = {
      name: $("#testimonial-name").val().trim(),
      category: $("#testimonial-category").val(),
      message: $("#testimonial-message").val().trim()
    };

    $submitButton.prop("disabled", true);
    $status.text("Enviando seu depoimento...");

    try {
      const response = await fetch(
        "https://s3fqc0snxj7701b1.4rx.lambda-web.sa-east-1.on.aws/depoimento",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Falha ao enviar depoimento.");
      }

      $status.text(
        "Seu depoimento foi recebido e será analisado. Após aprovação, poderá ser publicado em nosso site."
      );

      $testimonialForm[0].reset();

    } catch (error) {
      console.error("Erro ao enviar depoimento:", error);

      $status.text(
        "Não foi possível enviar seu depoimento. Tente novamente."
      );

    } finally {
      $submitButton.prop("disabled", false);
    }
  });

});

  // CARROSSEL DE DEPOIMENTOS


const depoimentos = [
  {
    categoria: "Aniversário",
    texto: "Estava tudo lindo! Tudo foi organizado com muito carinho. Adorei a festa!"
  },
  {
    categoria: "Casamento",
    texto: "Foi tudo maravilhoso. Cada detalhe tornou nosso dia ainda mais especial."
  },
  {
    categoria: "Festa de 15 anos",
    texto: "Uma noite inesquecível! Tudo estava perfeito e superou nossas expectativas."
  }
];

const $testimonialTrack = $(".testimonials-carousel__track");

// Cria e adiciona um cartão ao carrossel
function adicionarDepoimento(depoimento) {
  const $card = $("<article>", {
    class: "testimonial-card"
  });

  const $category = $("<span>", {
    class: "testimonial-card__category",
    text: depoimento.categoria
  });

  const $quote = $("<span>", {
    class: "testimonial-card__quote",
    "aria-hidden": "true",
    text: "“"
  });

  const $text = $("<p>", {
    text: depoimento.texto
  });

  $card.append($category, $quote, $text);
  $testimonialTrack.append($card);
}

// Alimenta o carrossel com os depoimentos cadastrados
depoimentos.forEach(adicionarDepoimento);

// Navegação do carrossel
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