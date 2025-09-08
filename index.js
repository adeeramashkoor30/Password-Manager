function generatePassword() {
      var length = document.getElementById("length").value;
      var includeUppercase = document.getElementById("uppercase").checked;
      var includeLowercase = document.getElementById("lowercase").checked;
      var includeNumbers = document.getElementById("numbers").checked;
      var includeSymbols = document.getElementById("symbols").checked;

      var uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      var lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
      var numberChars = "0123456789";
      var symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?/";

      var allChars = "";
      if (includeUppercase) allChars += uppercaseChars;
      if (includeLowercase) allChars += lowercaseChars;
      if (includeNumbers) allChars += numberChars;
      if (includeSymbols) allChars += symbolChars;

      var password = "";
      for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
      }

      document.getElementById("Conclude").textContent = password;
    }

    function copyPassword() {
      var password = document.getElementById("Conclude").textContent;
      navigator.clipboard.writeText(password).then(() => {
        alert("Password Copied!");
      });
    }