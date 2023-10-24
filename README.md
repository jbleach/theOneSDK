# congenial-octo-waffle

This SDK was created to help with development of Lord of the Rings (LotR) related
projects that use Javascript, providing a simple and easy interface to communicate with
[The One API](https://the-one-api.dev/).

## Requirements

To use this SDK, you will need:
- [Node.js](https://nodejs.org/)

Node installation will include [NPM](https://npmjs.com/) to handle all dependencies.

## Usage
The response format for all datasets from The One API is JSON. Before issuing most requests,
you will need to authenticate. All you need is a valid email address to [sign up here](https://the-one-api.dev/sign-up)
and obtain your very own access token.

You will need to send the access token with every request you make to The One API.

### Using Your Permanent Access Token
```js
const theOne = new Ring({
  baseURL: "https://the-one-api.dev/v2",
  Authorization: Bearer <your-access-token>
});
```
### Making Requests
Once you have obtained your private access token, you are ready to utilize the various
methods contained in this SDK to make request from The One API to fetch informatation
about LotR books, movies, characters, and quotes.  Following the promises notation, you
should use `.then()` to handle successes and `.catch()` to deal with any failures.

```js
theOne
  .getCharacterList({
    gender: "male",
    race: "elves",
    limit: 10
  }),
  .then(data => {
    // TODO: handle your data
  })
  .catch(error => {
    // TODO: deal with the error
  });
```

## Available Methods

### List Requests
- `allBooks()`
- `allMovies()`
- `allCharacters()`
- `allQuotes()`
- `allChapters()`

### Single Requests
- `getBook(queryObject)`
- `getMovie(queryObject)`
- `getCharacter(queryObject)`
- `getQuote(queryObject)`
- `getChapter(queryObject)`

### Filtered Requests
TBD

---
