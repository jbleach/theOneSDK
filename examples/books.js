const TheOne = require('../dist/theone-js-sdk.js');
const config = require('../secret.json');

const theone = new TheOne(config);

theone.listBooks()
  .then((data) => {
    console.log('list all of the LotR books.', data, '\n\n');
  })
  .catch((error) => {
    console.log(error);
  });