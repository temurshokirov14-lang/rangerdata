const input = document.getElementById("inp");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

async function getData() {
  if (!input.value) return;

  try {
    let response = await fetch(
      "https://api.nationalize.io/?name=" + input.value,
    );
    let data = await response.json();
    renderData(data.country);
  } catch (err) {
    console.log(err);
  }
}

btn.onclick = () => {
  getData();
};

function renderData(countries) {
  list.innerHTML = "";

  countries.forEach((item, i) => {
    let li = document.createElement("li");
    
    let prob = (item.probability * 100).toFixed(1);
    let countryId = item.country_id;

    li.innerHTML = `
      <div class="left">
        <span class="index">${i + 1}</span>
        <img class="flag" src="https://flagcdn.com/w20/${countryId.toLowerCase()}.png" />
        <span>${countryId}</span>
      </div>
      <span>${prob}%</span>
    `;

    list.appendChild(li);
  });
}