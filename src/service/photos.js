const url = 'https://api.pexels.com/v1';


const API_KEY = '563492ad6f917000010000017f488949f5c24f7cb9fc4ad4069c1050';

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