export async function getRecetas() {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=a`
  );
  const data = await res.json();

  console.log("Respuesta completa de la API:", data);

  return data.meals;
}

getRecetas(); //Prueba en consola
