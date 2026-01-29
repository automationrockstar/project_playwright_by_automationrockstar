/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const moment = require('moment-timezone');
const ReRegExp = require('reregexp').default;

class Common {

    // ------------------------------------------------------------
    // ⭐ FUNCTIONS 
    // ------------------------------------------------------------
    
    setNewGTIN() {
        let GTIN = "";
        try {
            let currentTimeInMills = Date.now() + "";
            let randomComponent = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            let tempGTIN = "0" + currentTimeInMills.substring(1, 10) + randomComponent;
            let sum = 0;
            for (let i = 0; i < tempGTIN.length; i++) {
                sum += tempGTIN[i] * (i % 2 === 0 ? 3 : 1);
            }
            let checksum = (10 - (sum % 10)) % 10;
            GTIN = tempGTIN + checksum;
        } catch {
            GTIN = "ERROR";
        }
        return GTIN;
    }
    // ------------------------------------------------------------

    async getValueFromAllOccurrence(jsonObject, attribute) {
        let result = [];
        let regex = new RegExp(attribute);
        Object.keys(jsonObject).forEach(key => {
            if (regex.test(key)) result.push(jsonObject[key]);
        });
        return result;
    }
    // ------------------------------------------------------------

    async getObjectFirstMatchValue(jsonObject, attribute, value) {
        return jsonObject.find(obj => obj[attribute] === value) || '';
    }
    // ------------------------------------------------------------

    async pause(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    // ------------------------------------------------------------

    sleep(ms) {
        const now = new Date().getTime();
        while (new Date().getTime() < now + ms) { }
    }
    // ------------------------------------------------------------

    checkArrayNull(array) {
        return Array.isArray(array) && array.length > 0;
    }
    // ------------------------------------------------------------

    randomNumber(max) {
        return Math.floor(Math.random() * max);
    }
    // ------------------------------------------------------------

    getRandomNumbers(length) {
        const chars = '0123456789';
        return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    }
    // ------------------------------------------------------------

    getRandomString(length) {
        const chars = 'abcdefghijklnopqrstuvxyz';
        return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    }
    // ------------------------------------------------------------

    getRandomAlphaNum(length) {
        const chars = 'ABCDEFGHIJKLNOPPQRSTUVXYZ1234567890';
        return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    }
    // ------------------------------------------------------------

    async generateTINNumbers(sellerCountry) {
        const patterns = {
            IN: /^[0-9]{2}[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}[1-9a-zA-Z]{1}Z[0-9a-zA-Z]{1}$/,
            CN: /^[a-zA-Z0-9]{18}$/,
            JP: /^[0-9]{13}$/,
            HK: /^[a-zA-Z0-9]{8}$/,
            UK: /^[a-zA-Z0-9]{8}$/,
            CA: /^[0-9]{9}$/,
            MX: /^[a-zA-Z0-9]{12}$/
        };

        if (patterns[sellerCountry]) {
            const re = await new ReRegExp(patterns[sellerCountry]);
            return re.build();
        }

        return null;
    }
    // ------------------------------------------------------------

    getDate(day = null) {
        const today = new Date();
        const dd = String(today.getDate() + (day || 0)).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yyyy = today.getFullYear();
        return `${yyyy}-${mm}-${dd}`;
    }
    // ------------------------------------------------------------

    getNextMonthDate() {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 2).padStart(2, '0');
        const yyyy = today.getFullYear();
        return `${yyyy}-${mm}-${dd}`;
    }
    // ------------------------------------------------------------

    getISTTime() {
        const currentTime = new Date();
        const ISTOffset = 330; // UTC +5:30
        const ISTTime = new Date(currentTime.getTime() + (ISTOffset + currentTime.getTimezoneOffset()) * 60000);
        const hours = ISTTime.getHours();
        const minutes = ISTTime.getMinutes();
        const seconds = ISTTime.getSeconds();
        return `${hours}:${minutes}:${seconds}`;
    }
    // ------------------------------------------------------------

    getLocalTime() {
        const str = '+8';
        const date = Date.now();
        const offset = parseInt(str.slice(1)) * 3600 * 1000;
        return str[0] === '+' ? date + offset : date - offset;
    }
    // ------------------------------------------------------------

    getFormattedTimeForTimezone(args) {
        const { timezone, unitToAddOrSub, valueToAddOrSub, format } = args;
        return moment().tz(timezone).add(valueToAddOrSub, unitToAddOrSub).format(format);
    }
    // ------------------------------------------------------------

    getBulkFormattedTimeForTimezoneExlcudingWeekends(args) {
        const { timezone, unitToAddOrSub, valueToAddOrSub, format } = args;
        let dates = [];

        for (let value of valueToAddOrSub) {
            let date = moment().tz(timezone).add(value, unitToAddOrSub);
            if (date.isoWeekday() >= 6) {
                date = date.add(2, unitToAddOrSub);
            }
            dates.push(date.format(format));
        }

        return dates;
    }
    // ------------------------------------------------------------

    getTestData(testpath) {
        return testpath.split('/').pop().replace(".spec.js", "");
    }
    // ------------------------------------------------------------
}

module.exports = Common;
