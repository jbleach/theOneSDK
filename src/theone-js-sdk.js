const axios = require("axios");
const url = require("url");
const isUrl = require("is-url");
const joinUrl = require("proper-url-join");
const pkg = require("../package.json");
const { isNullOrUndefined } = require("util");

const token = "";

/**@classdesc an API call
 * @class
 * @abstract
 */
class APICall {
  /**
   * Create an APICall.
   * @constructor
   * @param {string} baseURL - A string containing the base url for every api request.
   * @param {string} token - The api access token.
   * @param {Object} [data={}] - Optional object containing the request parameters.
   */
  constructor(baseURL, token) {
    if(!isUrl(baseURL)) throw new Error("The base URL provided is not valid.");

    this.baseURL = baseURL;
    this.token = token;
  }

  /**
   * Request information from the API.
   * @return {Promise} - Returns a Promise that will be fulfilled with either a JSON Object
   * containing the requested information or an Error message.
   */
  async send(method, url, data = {}) {
    let callURL = joinUrl(this.baseURL, url, {trailingSlash: true});

    const headers = {
      'User-Agent': "theone-js-sdk/"+ package.version
    };

    if(this.token) {
      headers["Authorization"] = "Bearer" + this.token;
    } else {
      throw new Error("No token found.");
    }

    //callURL = joinUrl(callURL, {trailingSlash: true, query: data});

    let body = "";

    if (Object.keys(data).length && data.constructor === Object) {
      callURL = joinUrl(callURL, { trailingSlash: true, query: data });
    }

    return axios(callURL, {
      httpsAgent: this.httpsAgent,
      httpAgent: this.httpAgent,
      method,
      data: body,
      headers
    }).then(response => {
      if(response.status >= 400) {
        return Promise.reject({
          status: response.status,
          message: response.statusText,
          body: response.data
        });
      }
      if(response.status >= 200 && response.status <= 202) {
        return response.data;
      }

      return {};
    });
  }
}

/**
 * @classdesc this class is TheOne SDK. All requests to the API can be made from this single function.
 * @class
 */
class TheOne {
  /**
   * Create TheOne SDK
   * @constructor
   * @param {String} options.baseURL - the URL with the account domain.
   * @param {String} options.httpsAgent - the https agent, allows options such as 'keepAlive' to be added
   * @param {String} options.httpAgent - the http agent, allows options such as 'keepAlive' to be added
   * @param {Object} options - an object containing the base URL and access token.
   */
  constructor(options) {
    this.options = options;
    this.baseURL = options.baseURL;
    this.token = options.token;

    this.api = new APICall(
      options.baseURL,
      options.httpsAgent,
      options.httpAgent,
      options.token
    );
  }

  /**
   * List all (or one according to the id provided) of the LotR books
   * @see {@link https://the-one-api.dev/documentation|API Call}
   * @param {Object} params - An object containing the id of the desired book.
   * @param {Boolean} [params.chapters] - Whether to return all chapters of desired book.
   * @return {Promise} Book - Returns a Promise the will either be an Object with the desired book(s)
   * or an Error message.
   */
  listBooks({id, ...options } = {}) {
    if(!id) {
      return this.api.send("GET", `book/`);
    } else {
      return this.api.send("GET", `book/${id}/`);
    }
  }
}