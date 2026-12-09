$(function () {
  var menu = $('nav ul')
  var mobileQuery = window.matchMedia('(max-width: 600px)')

  // CUSTOMIZE: פרטי הקשר של חברת הייעוץ (אימייל ומספר וואטסאפ בפורמט בינלאומי ללא +)
  var firmEmail = 'office@example.co.il'
  var firmWhatsApp = '972500000000'

  // Toggle mobile navigation menu
  $('#openup').on('click', function (e) {
    e.preventDefault()
    menu.slideToggle(280)
  })

  // Reset inline menu styles when resizing back to desktop
  $(window).on('resize', function () {
    if (!mobileQuery.matches) {
      menu.removeAttr('style')
    }
  })

  // Smooth scrolling for all section links (excluding #openup)
  $('a[href^="#"]')
    .not('#openup')
    .on('click', function (event) {
      var targetId = $(this).attr('href')
      if (targetId.length > 1) {
        var $target = $(targetId)

        if ($target.length) {
          event.preventDefault()

          var isMobile = mobileQuery.matches
          if (isMobile && menu.is(':visible')) {
            menu.slideUp(280)
          }

          // Always use collapsed 70px header height on mobile so previous section never peeks through
          var headerHeight = isMobile
            ? 70
            : $('#top-header').outerHeight() || 70

          $('html, body').animate(
            {
              scrollTop: $target.offset().top - headerHeight,
            },
            600
          )
        }
      }
    })

  // Interactive FAQ Accordion using jQuery slideToggle
  $('.faq-question').on('click', function () {
    var $item = $(this).closest('.faq-item')
    var $answer = $item.find('.faq-answer')
    var isCurrentlyOpen = $item.hasClass('active')

    // Close any other open FAQ items
    $('.faq-item')
      .not($item)
      .removeClass('active')
      .find('.faq-answer')
      .slideUp(250)

    $('.faq-item')
      .not($item)
      .find('.faq-question')
      .attr('aria-expanded', 'false')

    // Toggle clicked FAQ item
    $item.toggleClass('active')
    $(this).attr('aria-expanded', !isCurrentlyOpen)
    $answer.slideToggle(250)
  })

  // WhatsApp direct click-to-chat button
  $('#whatsapp-btn').on('click', function () {
    var text = encodeURIComponent(
      'שלום, אשמח לתאם פגישת אבחון עסקי עם נובה ייעוץ עסקי.'
    )
    window.open(
      'https://wa.me/' + firmWhatsApp + '?text=' + text,
      '_blank',
      'noopener'
    )
  })

  // Static Lead Capture Form Handler with validation + mailto trigger
  $('#lead-form').on('submit', function (event) {
    event.preventDefault()

    var $status = $('#form-status')
    var name = $('#lead-name').val().trim()
    var company = $('#lead-company').val().trim()
    var phone = $('#lead-phone').val().trim()
    var topic = $('#lead-topic').val()
    var notes = $('#lead-notes').val().trim()

    $status.removeClass('error')

    if (name.length < 2) {
      $status.addClass('error').text('נא להזין שם מלא ותפקיד.')
      $('#lead-name').focus()
      return
    }

    if (company.length < 2) {
      $status.addClass('error').text('נא להזין את שם החברה או העסק.')
      $('#lead-company').focus()
      return
    }

    if (phone.replace(/\D/g, '').length < 9) {
      $status.addClass('error').text('נא להזין מספר טלפון נייד תקין.')
      $('#lead-phone').focus()
      return
    }

    if (!topic) {
      $status.addClass('error').text('נא לבחור תחום ייעוץ מרכזי.')
      $('#lead-topic').focus()
      return
    }

    var subject = encodeURIComponent('פנייה לפגישת אבחון עסקי - ' + company)
    var body = encodeURIComponent(
      'שם ותפקיד: ' +
        name +
        '\n' +
        'שם החברה: ' +
        company +
        '\n' +
        'טלפון נייד: ' +
        phone +
        '\n' +
        'תחום ייעוץ מרכזי: ' +
        topic +
        '\n' +
        'פרטים נוספים: ' +
        (notes || 'ללא הערות')
    )

    $status.text('פותח את תוכנת המייל שלך לשליחת הפנייה...')
    window.location.href =
      'mailto:' + firmEmail + '?subject=' + subject + '&body=' + body
  })
})
