function enableBtn() {
  var response = grecaptcha.getResponse();
  var $result = $('#myParagraph');

  if(response.length === 0) { 
    $result.text("reCaptcha not verified"); 
  }
  else { 
      $result.text("reCaptcha Verified");
    document.getElementById("g-recaptcha-response").setAttribute('value', response);
     document.getElementById("button1").disabled = false;
  }
}

