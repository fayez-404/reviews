const reviews = [
  {
    name: "Ahmed Hassan",
    job: "Software Engineer",
    review: "This app is super intuitive and fast. I was able to get started immediately without any confusion. Really impressed with the performance."
  },
  {
    name: "Sara Mohamed",
    job: "Graphic Designer",
    review: "The UI is clean and visually appealing. I especially love the color combinations and smooth transitions."
  },
  {
    name: "Omar Khaled",
    job: "Data Analyst",
    review: "Very useful tool for daily tasks. It saves me a lot of time and simplifies my workflow significantly."
  },
  {
    name: "Nour Ali",
    job: "Marketing Specialist",
    review: "I like how simple yet powerful this app is. It helps me stay organized and productive."
  },
  {
    name: "Youssef Ibrahim",
    job: "Backend Developer",
    review: "The functionality is solid and reliable. Everything works as expected without bugs or delays."
  },
  {
    name: "Mariam Adel",
    job: "Content Creator",
    review: "Amazing experience! It makes my work much easier and more enjoyable."
  },
  {
    name: "Karim Mostafa",
    job: "UI/UX Designer",
    review: "Great attention to detail in the design. The user experience feels very smooth and natural."
  },
  {
    name: "Laila Mahmoud",
    job: "Project Manager",
    review: "Helps me keep track of tasks efficiently. A great addition to my daily workflow."
  }
];

const name = document.getElementById("name");
const job = document.getElementById("job");
const review = document.getElementById("review");
const photo = document.getElementById("reviewer-photo");
const prevButton = document.getElementById("prev"); 
const nextButton = document.getElementById("next");
const surpriseMe = document.getElementById("surpriseMe");

let index = 0 ;

nextButton.onclick = () =>{
    if (index >= reviews.length-1){
        index = 0 ;
    }
    else {
        index++;
    }
    showDetails();
};

prevButton.onclick = () =>{
    if (index <= 0){
        index = reviews.length-1 ;
    }
    else {
        index--;
    }
    showDetails();
};

surpriseMe.onclick = () =>{
    index = Math.floor(Math.random() * reviews.length);
    showDetails();
};

function showDetails(){
    name.textContent =reviews[index].name;
    job.textContent = reviews[index].job ;
    review.textContent = reviews[index].review;
    photo.src = `images/${index+1}.jpg` ; 
}