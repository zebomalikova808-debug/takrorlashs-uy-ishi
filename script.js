let carsBox = document.getElementById("carsBox");

let cars = [
  {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWZsOX4lE219Afyqxgk9D5ZgawMQPMdp7OFFt-HYiF6L19vK_d_Fh3IJGQ&s=10",
    name: "BMW",
    color: "black",
    price: 100000,
  },
  {
    id: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwm6N6qR-NrVVRXUfAjDG4iMzC6lYqDdwAGTtnwO6Bcw&s=10",
    name: "MERS",
    color: "yellow",
    price: 60000,
  },
  {
    id: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7PdrerDg2Ys7kIsy0ZH3FW5_PaSgTSOoMegkVh3kR0Q&s=10",
    name: "Lamborgini",
    color: "red",
    price: 150000,
  },
];

cars.forEach((car) => {
  let box = document.createElement("div");
  box.className = "p-[20px] w-[300px] border rounded-[10px]";

  box.innerHTML = `
      <img class="h-[260px] object-contain" width="260" src="${car.img}" alt="">
      <h2>${car.id}. ${car.name}</h2>
      <div class="border rounded-[10px]" style=" width: 50px; height: 50px; background-color:${car.color};"></div>
      <p>Narxi: <b> ${car.price}$</b></p>
      <button class="like-btn px-6 py-2 bg-rose-600 text-white rounded-md text-sm font-medium">Like</button>
      <div class="heart my-6 text-4xl">🩶</div>
    `;

  let likeBtn = box.querySelector(".like-btn");
  let heart = box.querySelector(".heart");
  let isLiked = false;

  likeBtn.onclick = () => {
    if (isLiked === false) {
      heart.textContent = "❤️";
      isLiked = true;
    } else {
      heart.textContent = "🩶";
      isLiked = false;
    }
  };

  carsBox.appendChild(box);
});
