(function ($) {
	
	$(function() {
		
		var contactForm = $( '#contact-form' );
		var loader = contactForm.find('.ajax-loader');
		
		contactForm.submit(function()
		{
			if (contactForm.valid())
			{
				loader.css('display', 'block');
				var formValues = $(this).serialize();
				
				$.post($(this).attr('action'), formValues, function()
				{
					contactForm.clearForm();
					$('.alert').removeClass('error').text('Message sent successfully!').fadeIn().delay(3000).fadeOut();
					loader.hide();
				}).fail(function()
				{
					$('.alert').addClass('error').text('Message could not be sent. Please try again.').fadeIn().delay(3000).fadeOut();
					loader.hide();
				});
			}
			
			return false;
		});
	
	});
	
	
	$.fn.clearForm = function() {
	  return this.each(function() {
	    var type = this.type, tag = this.tagName.toLowerCase();
	    if (tag == 'form')
	      return $(':input',this).clearForm();
	    if (type == 'text' || type == 'password' || tag == 'textarea')
	      this.value = '';
	    else if (type == 'checkbox' || type == 'radio')
	      this.checked = false;
	    else if (tag == 'select')
	      this.selectedIndex = -1;
	  });
	};

})(jQuery);