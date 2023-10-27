# Lord of the Rings SDK

This SDK was created to help with development of Lord of the Rings (LotR) related
projects that use Javascript, providing a simple and easy interface to communicate with
[The One API](https://the-one-api.dev/).

## Requirements

To use this SDK, you will need:
- [Node.js](https://nodejs.org/)

Node installation will include [NPM](https://npmjs.com/) to handle all dependencies.

Listening to the [Lord of the Rings Soundtrack](https://open.spotify.com/playlist/0uwqioeN6C1NuXwjNVtY5f?si=yDtzMopGS3G6KP1Hp1Z1Tw)
while using this SDK is not required but highly encouraged.

## Usage
The response format for all datasets from The One API is JSON. Before issuing most requests,
you will need to authenticate. All you need is a valid email address to [sign up here](https://the-one-api.dev/sign-up)
and obtain your very own access token.

You will need to send the access token with every request you make to The One API using this SDK.

This SDK provides an object named `TheOne` which contains methods that map to and combine the calls and parameters
defined in [TheOneAPI documentation](https://the-one-api.dev/documentation).

For further help and example usage, please refer to the [examples folder](https://examples).

### Using Your Permanent Access Token
```js
const theone = new TheOne({
  baseURL: "https://the-one-api.dev/v2",
  Authorization: Bearer <your-access-token>
});
```

*Note: for convenience you can enter the above details into the secret.json file. Please see example files for usage.

### Making Requests
Once you have obtained your private access token, you are ready to utilize the various
methods contained in this SDK to make requests from The One API to fetch informatation
about LotR books, movies, characters, and quotes. Following Javascript promises methodology, you
should use `.then()` to handle successful requests and `.catch()` to deal with any failures.

```js
theone
  .listMovies(),
  .then(data => {
    // TODO: handle your data
  })
  .catch(error => {
    // TODO: deal with the error
  });
```
## Available Methods

### List Requests
- `listBooks( optional optionsObject )`
Returns a list of the LotR Books - may request a specific book by id or filter/sort/paginate the request.
- `listMovies( optional optionsObject )`
Returns a list of the LotR Movies - may request a specific movie by id or filter/sort/paginate the request.
- `listCharacters( optional optionsObject )`
Returns a list of the LotR Characters - may request a specific character by id or filter/sort/paginate the request.
- `listQuotes( optional optionsObjects )`
Returns a list of the LotR Quotes - may request a specific quote by id or filter/sort/paginate the request.
- `listChapters( optional optionsObject )`
Returns a list of the LotR Book Chapters - may request a specific chapter by id or filter/sort/paginate the request.

### Relational Requests
- `listBookChapters( required optionsObject )`
- `listMovieQuotes( required optionsObject )`
- `listCharacterQuotes( required optionsObject )`

### Options
#### ID
example:
```js
theone.listMovieQuotes({id: "5cd95395de30eff6ebccde5c"});
```

#### Filtering
examples:
```js
theone.listMovies({name: "The Return of the King"});
theone.listCharacters({name!: "Gandalf"});  // note '!' for negative match
theone.listCharacters({race: "Hobbit,Human"});
theone.listQuotes({ dialog: "/precious/i" });
```

#### Pagination
examples:
```js
theone.listCharacters({limit: 50});
theone.listCharacters({page: 2});
theone.listCharacters({offset: 100});
```

#### Sorting
examples:
```js
theone.listCharacters({sort: "name:asc"});
theone.listQuotes({sort: "character:desc"});
```
