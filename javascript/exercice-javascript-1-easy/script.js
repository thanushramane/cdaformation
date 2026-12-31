const firstName = 'Thanush';
const age = 25; // Exemple
const isStudent = true;
const hobbies = ['Informatique', 'Lecture', 'Sport'];
const person = { firstName, age, city: 'Colombes' };

console.log(typeof firstName, typeof age, typeof isStudent, typeof hobbies, typeof person);

function createDescription(age, city) {
  return `J'ai ${age} ans et j'habite à ${city}.`;
}

document.querySelector('#name').textContent = person.firstName;
document.querySelector('#description').textContent = createDescription(person.age, person.city);
const list = document.querySelector('#hobbies');
for (const hobby of hobbies) {
  const item = document.createElement('li');
  item.textContent = hobby;
  list.appendChild(item);
}
document.querySelector('#theme-button').addEventListener('click', () => {
  document.querySelector('.card').classList.toggle('card--dark');
});
