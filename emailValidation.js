$(document).ready(function() {
  var $email = $('#emailInput');
  var $error = $('#emailError');
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail() {
    var value = $email.val().trim();
    if (value === '') {
      $error.text('Please enter your email address');
      return false;
    }
    if (!emailRegex.test(value)) {
      $error.text('Please enter a valid email address');
      return false;
    }
    $error.text('');
    return true;
  }

  $email.on('blur input', validateEmail);
});
