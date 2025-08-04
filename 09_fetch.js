fetch('https://apis.datos.gob.ar/georef/api/provincias')
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log(error);
  });