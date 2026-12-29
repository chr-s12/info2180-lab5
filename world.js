document.addEventListener('DOMContentLoaded', function () {

  const lookupButton = document.getElementById('lookup');
  const cityLookupButton = document.getElementById('CityLookup');
  const countryInput = document.getElementById('country'); // adjust id to match your input field
  const resultDiv = document.getElementById('result');

  lookupButton.addEventListener('click', function () {

    const country = countryInput.value;

    fetch('world.php?country=' + encodeURIComponent(country))
      .then(function (response) {
        return response.text();
      })
      .then(function (data) {
        resultDiv.innerHTML = data;
      })
      .catch(function (error) {
        console.error('Error fetching data:', error);
      });

  });
cityLookupButton.addEventListener('click', function () {

    const country = countryInput.value;
    fetch('world.php?country=' + encodeURIComponent(country) + '&lookup=cities')
      .then(function (response) {
        return response.text();
      })
      .then(function (data) {
        resultDiv.innerHTML = data;
      })
      .catch(function (error) {
        console.error('Error fetching data:', error);
      });
    });
});