function fetchUserData(userId, callback) {
  console.log(`[1] пошук ID: ${userId}...`);
  setTimeout(() => {
    const fakeDatabase = {
      1: { id: 1, name: "Олексій", role: "user" },
      2: { id: 2, name: "Маркіян", role: "admin" }
    };

    const user = fakeDatabase[userId];
    if (user) {
      callback(null, user);
    } else {
      callback(new Error(`Користувача з ID ${userId} не знайдено`), null);
    }
  }, 1500);
}

fetchUserData(1, (err, user) => {
  const { name, role } = user;
  console.log("знайшли:", name, role);
});