const bcrypt = require('bcryptjs');

const password = '629022914Ca$';

bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Password hash for SQL:');
  console.log(hash);
});
