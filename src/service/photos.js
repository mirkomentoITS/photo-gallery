const url = 'https://api.pexels.com/v1';


const API_KEY = 'CHIAVE';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: API_KEY,
  },
};


export async function loadPhotos() {

  const res = await fetch(`${url}/search?query=nature&per_page=10`, options);

  if (!res.ok) throw new Error("Request failed");

  const data = await res.json();
  return data.photos;
}
