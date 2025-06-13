document.addEventListener("DOMContentLoaded", function() {
    fetch('/AAAAA/header/navbar.html')
      .then(response => {
         if (!response.ok) {
            throw new Error('Network response was not ok');
         }
         return response.text();
      })
      .then(htmlContent => {
          const headPlaceholder = document.getElementById('navbar');

          if (headPlaceholder) {
              headPlaceholder.innerHTML = htmlContent
              console.log('batata')
            } else {
              console.error('deu ruim');
          }
        })
      .catch(error => {
          console.error('Error fetching navbar:', error);
      });
});