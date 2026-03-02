function generatePassword(length) {
  // Define valid characters for the password
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  
  let password = '';
  
  // Generate random password of specified length
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  
  // Check if password has more than one unique character
  // If not, generate a new one recursively
  if (new Set(password).size < 2) {
    return generatePassword(length);
  }
  
  return password;
}

// Call the function with a numeric argument and store in password variable
const password = generatePassword(12);

// Log the result
console.log('Generated password: ' + password);