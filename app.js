const userGrid = document.getElementById('user-grid');
const loader = document.getElementById('loader');
const error = document.getElementById('error');

function createUserCard(user) {
  const name = `${user.name.first} ${user.name.last}`;
  const location = `${user.location.city}, ${user.location.country}`;
  const picture = user.picture.large;
  const email = user.email;
  const phone = user.phone;
  const age = user.dob.age;
  const gender = user.gender.charAt(0).toUpperCase() + user.gender.slice(1);

  const card = document.createElement('div');
  card.className = 'rounded-2xl overflow-hidden shadow-md flex flex-col transition-transform duration-200 hover:scale-105';
  card.style.backgroundColor = '#ffffff';

  card.innerHTML = `
    <div class="flex flex-col items-center pt-8 pb-4 px-6" style="background-color: #f0f4f8;">
      <img src="${picture}" alt="${name}"
        class="rounded-full object-cover border-4 mb-4"
        style="width: 90px; height: 90px; border-color: #3b5bdb;"/>
      <h3 class="font-semibold text-base text-center" style="color: #1a1a1a;">${name}</h3>
      <span class="text-xs font-medium mt-1 px-3 py-0.5 rounded-full"
        style="background-color: #3b5bdb; color: #ffffff;">${gender}, ${age}</span>
    </div>
    <div class="p-5 flex flex-col gap-2 flex-1">
      <div class="flex items-start gap-2">
        <span class="text-xs font-light w-16 shrink-0" style="color: #aaaaaa;">Email</span>
        <span class="text-xs font-medium truncate" style="color: #1a1a1a;">${email}</span>
      </div>
      <div class="flex items-start gap-2">
        <span class="text-xs font-light w-16 shrink-0" style="color: #aaaaaa;">Phone</span>
        <span class="text-xs font-medium" style="color: #1a1a1a;">${phone}</span>
      </div>
      <div class="flex items-start gap-2">
        <span class="text-xs font-light w-16 shrink-0" style="color: #aaaaaa;">Location</span>
        <span class="text-xs font-medium" style="color: #1a1a1a;">${location}</span>
      </div>
      <div class="mt-auto pt-3 border-t" style="border-color: #f0f0f0;">
        <span class="text-xs font-light" style="color: #aaaaaa;">
          Registered: ${new Date(user.registered.date).getFullYear()}
        </span>
      </div>
    </div>
  `;

  return card;
}
async function fetchUsers() {
  try {
    const res = await fetch('https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=20');
    const data = await res.json();
console.log(data)
    if (!res.ok) throw new Error(data.message || 'Failed to fetch users');

    const users = data.data.data;

    loader.classList.add('hidden');
    userGrid.classList.remove('hidden');
    userGrid.classList.add('grid');

    users.forEach(user => {
      userGrid.appendChild(createUserCard(user));
    });

  } catch (err) {
    loader.classList.add('hidden');
    error.classList.remove('hidden');
    error.textContent = err.message || 'Something went wrong.';
  }
}

fetchUsers();