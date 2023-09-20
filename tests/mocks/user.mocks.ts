// Object representing a request body without the 'username' field.
const bodyWithoutUsername = {
    password: '123'
  }
  
  // Object representing a request body without the 'password' field.
  const bodyWithoutPassword = {
    username: 'userTeste'
  }
  
  // Object representing a complete request body with both 'username' and 'password'.
  const bodyComplete = {
    username: 'userTeste',
    password: '123'
  }
  
  // Export the objects for use in other parts of the code.
  export default {
    bodyWithoutUsername,
    bodyWithoutPassword,
    bodyComplete,
  }
  