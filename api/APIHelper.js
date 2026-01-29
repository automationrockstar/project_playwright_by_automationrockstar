/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const moment = require("moment-timezone");
const req = require("supertest");

class APIHelper {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    

  async sendGetRequest(msg, url, headers, queryParams, disableTLSCerts = null) {
    if (!queryParams) queryParams = null;
    if (url.startsWith("https")) disableTLSCerts = true;

    try {
      const request = req("").get(url);
      if (headers) request.set(headers);
      if (queryParams) request.query(queryParams);
      if (disableTLSCerts) request.disableTLSCerts();

      return await request;
    } catch (e) {
      return e;
    }
  }
  // ------------------------------------------------------------


  async sendPostRequest(msg, url, headers, requestBody, file, queryParams, disableTLSCerts = null, printLogs = true) {
    if (url.startsWith("https")) disableTLSCerts = true;

    try {
      const request = req("").post(url).set(headers);
      if (queryParams) request.query(queryParams);

      if (file) {
        request.attach("file", file);
      } else {
        request.send(requestBody);
      }

      if (disableTLSCerts) request.disableTLSCerts();

      return await request;
    } catch (e) {
      return e;
    }
  }
  // ------------------------------------------------------------


  async sendDeleteRequest(msg, url, headers, disableTLSCerts = null) {
    if (url.startsWith("https")) disableTLSCerts = true;

    try {
      const request = req("").delete(url).set(headers);
      if (disableTLSCerts) request.disableTLSCerts();

      return await request;
    } catch (e) {
      return e;
    }
  }
  // ------------------------------------------------------------


  async sendPutRequest(msg, url, headers, requestBody, disableTLSCerts = null, queryParams = '', printLogs = true) {
    if (url.startsWith("https")) disableTLSCerts = true;

    try {
      const request = req("").put(url).set(headers).send(requestBody);
      if (queryParams) request.query(queryParams);
      if (disableTLSCerts) request.disableTLSCerts();

      return await request;
    } catch (e) {
      return e;
    }
  }
  // ------------------------------------------------------------


  getFormattedTimeForTimezone(args) {
    try {
      const { timezone, unitToAddOrSub, valueToAddOrSub, format } = args;
      return moment().tz(timezone).add(valueToAddOrSub, unitToAddOrSub).format(format);
    } catch (e) {
      return e.toString();
    }
  }
  // ------------------------------------------------------------


  async pause(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  // ------------------------------------------------------------

}

module.exports = APIHelper;

